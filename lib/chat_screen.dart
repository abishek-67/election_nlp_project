import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:speech_to_text/speech_to_text.dart' as stt;
import 'package:flutter_tts/flutter_tts.dart';
import 'package:flutter_js/flutter_js.dart';
import 'package:permission_handler/permission_handler.dart';

class ChatMessage {
  final String text;
  final bool isUser;
  ChatMessage({required this.text, required this.isUser});
}

class ChatScreen extends StatefulWidget {
  const ChatScreen({super.key});

  @override
  State<ChatScreen> createState() => _ChatScreenState();
}

class _ChatScreenState extends State<ChatScreen> {
  final List<ChatMessage> _messages = [];
  final TextEditingController _textController = TextEditingController();
  final ScrollController _scrollController = ScrollController();

  late stt.SpeechToText _speech;
  late FlutterTts _flutterTts;
  late JavascriptRuntime _jsRuntime;
  
  bool _isListening = false;
  bool _isJsReady = false;

  @override
  void initState() {
    super.initState();
    _speech = stt.SpeechToText();
    _flutterTts = FlutterTts();
    _requestPermissions().then((_) {
      _initJsEngine();
      _initTts();
    });
  }

  Future<void> _requestPermissions() async {
    await [Permission.microphone, Permission.speech].request();
  }

  Future<void> _initTts() async {
    await _flutterTts.setLanguage("en-US");
    await _flutterTts.setSpeechRate(0.5);
    await _flutterTts.setVolume(1.0);
    await _flutterTts.setPitch(1.0);
  }

  Future<void> _initJsEngine() async {
    _jsRuntime = getJavascriptRuntime();
    try {
      String engineCode = await rootBundle.loadString('assets/nlp_engine.js');
      // Remove export keyword if present to avoid syntax errors in JS engine
      engineCode = engineCode.replaceAll('export function processQuery', 'function processQuery');
      final jsResult = _jsRuntime.evaluate(engineCode);
      if (jsResult.isError) {
        print("JS Engine Init Error: ${jsResult.stringResult}");
      } else {
        setState(() {
          _isJsReady = true;
          _messages.add(ChatMessage(text: 'Hello! I am your Election Assistant. Ask me about parties, symbols, leaders, or CM candidates.', isUser: false));
        });
        await _flutterTts.speak(_messages.first.text);
      }
    } catch (e) {
      print("Error loading JS: $e");
    }
  }

  void _handleSubmitted(String text) {
    if (text.trim().isEmpty) return;
    
    _textController.clear();
    setState(() {
      _messages.add(ChatMessage(text: text, isUser: true));
    });
    _scrollToBottom();
    _processWithNlp(text);
  }

  Future<void> _processWithNlp(String input) async {
    if (!_isJsReady) return;
    
    // Safely escape the input for JS
    final escapedInput = input.replaceAll("'", "\\'").replaceAll('"', '\\"').replaceAll('\n', '\\n');
    final jsCode = 'processQuery("$escapedInput")';
    
    final jsResult = _jsRuntime.evaluate(jsCode);
    String response = 'Sorry, an error occurred.';
    
    if (!jsResult.isError) {
      response = jsResult.stringResult;
      // The JS runtime returns string mapped values wrapped in quotes sometimes, trim them if so
      if (response.startsWith('"') && response.endsWith('"')) {
        response = response.substring(1, response.length - 1);
      }
    } else {
      print("JS Eval Error: ${jsResult.stringResult}");
    }
    
    setState(() {
      _messages.add(ChatMessage(text: response, isUser: false));
    });
    _scrollToBottom();
    await _flutterTts.speak(response);
  }

  void _listen() async {
    if (!_isListening) {
      bool available = await _speech.initialize(
        onStatus: (val) => print('onStatus: $val'),
        onError: (val) => print('onError: $val'),
      );
      if (available) {
        setState(() => _isListening = true);
        _speech.listen(
          onResult: (val) => setState(() {
            _textController.text = val.recognizedWords;
          }),
        );
      }
    } else {
      setState(() => _isListening = false);
      _speech.stop();
    }
  }

  void _scrollToBottom() {
    Future.delayed(const Duration(milliseconds: 100), () {
      if (_scrollController.hasClients) {
        _scrollController.animateTo(
          _scrollController.position.maxScrollExtent,
          duration: const Duration(milliseconds: 300),
          curve: Curves.easeOut,
        );
      }
    });
  }

  @override
  void dispose() {
    _jsRuntime.dispose();
    _flutterTts.stop();
    _textController.dispose();
    _scrollController.dispose();
    super.dispose();
  }

  Widget _buildMessage(ChatMessage message) {
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 5.0, horizontal: 10.0),
      child: Row(
        mainAxisAlignment: message.isUser ? MainAxisAlignment.end : MainAxisAlignment.start,
        children: [
          Flexible(
            child: Container(
              padding: const EdgeInsets.symmetric(vertical: 10.0, horizontal: 15.0),
              decoration: BoxDecoration(
                color: message.isUser ? const Color(0xFF3797F0) : Colors.white,
                borderRadius: BorderRadius.circular(15.0),
                boxShadow: [
                  BoxShadow(
                    color: Colors.grey.withOpacity(0.2),
                    blurRadius: 2.0,
                    offset: const Offset(0, 1),
                  )
                ],
              ),
              child: Text(
                message.text,
                style: const TextStyle(fontSize: 16.0),
              ),
            ),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF3797F0),
      appBar: AppBar(
        backgroundColor: const Color(0xFF3797F0),
        title: const Text('Election Chatbot', style: TextStyle(color: Colors.white)),
        elevation: 0,
      ),
      body: Column(
        children: [
          Expanded(
            child: ListView.builder(
              controller: _scrollController,
              padding: const EdgeInsets.all(8.0),
              itemCount: _messages.length,
              itemBuilder: (context, index) {
                return _buildMessage(_messages[index]);
              },
            ),
          ),
          const Divider(height: 1.0),
          Container(
            decoration: BoxDecoration(color: Theme.of(context).cardColor),
            child: _buildTextComposer(),
          ),
        ],
      ),
    );
  }

  Widget _buildTextComposer() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8.0, vertical: 8.0),
      child: Row(
        children: [
          Expanded(
            child: TextField(
              controller: _textController,
              decoration: InputDecoration(
                hintText: 'Type a message...',
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(25.0),
                  borderSide: BorderSide.none,
                ),
                filled: true,
                fillColor: Colors.white,
                contentPadding: const EdgeInsets.symmetric(horizontal: 20.0, vertical: 10.0),
              ),
            ),
          ),
          const SizedBox(width: 8.0),
          GestureDetector(
            onTap: _listen,
            child: CircleAvatar(
              backgroundColor: _isListening ? Colors.red : const Color(0xFF0095F6),
              child: Icon(_isListening ? Icons.mic_off : Icons.mic, color: Colors.black),
            ),
          ),
          const SizedBox(width: 8.0),
          GestureDetector(
            onTap: () => _handleSubmitted(_textController.text),
            child: const CircleAvatar(
              backgroundColor: const Color(0xFF0095F6),
              child: const Icon(Icons.send, color: Colors.white),
            ),
          ),
        ],
      ),
    );
  }
}
