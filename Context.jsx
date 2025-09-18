import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  // Function to create a delay and add words one by one
  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResultData((prev) => prev + nextWord);
    }, 75 * index);
  };

  // Start a new chat
  const newChat = () => {
    setLoading(false);
    setShowResult(false);
  };

  // Main function to send prompt
  const onSent = async (prompt) => {
    setResultData("");
    setLoading(true);
    setShowResult(true);

    let response;

    if (prompt !== undefined) {
      response = await runChat(prompt); // Gemini API call
      setRecentPrompt(prompt);
    } else {
      setPrevPrompts((prev) => [...prev, input]);
      setRecentPrompt(input);
      response = await runChat(input); // Gemini API call
    }

    // Formatting response
    let responseArray = response.split("*");
    let formattedResponse = "";

    for (let i = 0; i < responseArray.length; i++) {
      if (i === 0 || i % 2 !== 1) {
        formattedResponse += responseArray[i];
      } else {
        formattedResponse += `<b>${responseArray[i]}</b>`;
      }
    }

    let withLineBreaks = formattedResponse.split("*").join("</br>");
    let newResponseArray = withLineBreaks.split(" ");

    for (let i = 0; i < newResponseArray.length; i++) {
      const nextWord = newResponseArray[i];
      delayPara(i, nextWord + " ");
    }

    setResultData(formattedResponse);
    setLoading(false);
    setInput("");
  };

  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    setRecentPrompt,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    newChat,
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;



// import { createContext, useState } from "react";
// import runChat from "../config/gemini";

// export const Context = createContext();

// const ContextProvider = (props) => {

//     const [input,setInput] = useState("");
//     const [recentPrompt,setRecentPrompt] = useState("");
//     const [prevPrompts,setPrevPrompts] = useState([]);
//     const [showReult,setShowResult] = useState(false);
//     const [loading,setLoading] = useState(false);
//     const [resultData,setResultData] = useState("");

//     const delayPara = (index,nextWord) => {
//         setTimeout(function () {
//             setResultData(prev=>prev+nextWord);
//         },75*index)
//     }

//     const newChat = () => {
//         setLoading(false)
//         setShowResult(false)
//     }


//     const onSent = async (prompt) => {

//         setResultData("")
//         setLoading(true)
//         setShowResult(true)
//         let response;
//         if (prompt !== undefined) {
//             response = await runChat(prompt)
//             setRecentPrompt(prompt)
//         }
//         else 
//         {
//             setPrevPrompts(prev=>[...prev,input])
//             setRecentPrompt(input)
//             response = await runChat(input)
//         }
       
//         let responseArray = response.split("*");
//         let newResponse = "";
//         for(let i=0; i < responseArray.length; i++) 
//     {
//             if (i===0 || i%2 !== 1) {
//                 newResponse += responseArray[i];
//             }
//             else {
//                 // newResponse =+ "<b>"+responseArray[i]+"</b>";
//                 newResponse += "<b>"+responseArray[i]+"</b>";

//             }
//         }
//         let newResponse2 = newResponse.split("*").join("</br>")
//         let newResponseArray = newResponse2.split(" ");
//         for (let i = 0; i<newResponseArray.length;i++)
//         {
//             const nextWord = newResponseArray[i];
//             delayPara(i,nextWord + " ")
//         }
//         setResultData(newResponse)
//         setLoading(false)
//         setInput("")
//     }

//     const contextValue = {
//         prevPrompts,
//         setPrevPrompts,
//         onSent,
//         setRecentPrompt,
//         recentPrompt,
//         showReult,
//         loading,
//         resultData,
//         input,
//         setInput,
//         newChat
//     }

//     // onSent("What is react js")
    
//     // const contextValue = {

//     // }

//     return (
//         <Context.Provider value={contextValue}>
//             {props.children}
//         </Context.Provider>
//     )
// }

// export default ContextProvider
