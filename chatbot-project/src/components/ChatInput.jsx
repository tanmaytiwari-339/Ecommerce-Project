import { useState} from 'react'
import {Chatbot} from 'supersimpledev';
import './ChatInput.css';
export function ChatInput({chatMessages,setChatMessages}) {
  const [inputText, setInputText] = useState('');
  function handleKeyDown(event){
    if(event.key === 'Enter'){
      sendMessage();
    }
  }
  function saveInputText(event){
    setInputText(event.target.value);
  }
  function sendMessage(){
    if(!inputText.trim()) return;
    const newChatMessage = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      }
    ]
    setChatMessages(newChatMessage);
    setInputText('');
    setTimeout(()=>{
      const response = Chatbot.getResponse(inputText);
      setChatMessages([
        ...newChatMessage,
        {
          message: response,
          sender: 'robot',
          id: crypto.randomUUID()
        }
      ]);
    },1000);
    
    setInputText('');
  }
  return (
    <div className="chat-input-container">
      <input
        className="chat-input" 
        placeholder="Send a message to Chatbot" 
        size="30"
        onChange={saveInputText}
        value = {inputText}
        onKeyDown = {handleKeyDown}
      />
      <button
        className="send-button"
        onClick={sendMessage}
      >Send</button>
    </div>
  );
}