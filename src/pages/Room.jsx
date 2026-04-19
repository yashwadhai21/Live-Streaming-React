import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt'
import React from 'react'
import { useParams } from 'react-router-dom'

const Room = () => {

  let {roomId} = useParams()

  //genrate a random id
  function randomID(){
    let result =""
    if(result) return result
    var chars = '12345qwertyuiopasdfgh7890jklmnbvcxzMNBVCXZASDFGHJKLQWERTYUIOP',
    maxPos = chars.length,i,
    len = len || 5
    for(i=0 ; i<len ;i++){
      result += chars.charAt(Math.floor(Math.random() * maxPos))
    }
    return result
  }

  const appID = import.meta.env.VITE_MYAPP_ID
  const serverSecret = import.meta.env.VITE_MY_SERVER_SECRET
  const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(appID,serverSecret,roomId,randomID(5) , randomID(5))

  let myMeeting = async (Element) =>{
    //create instance object for kit token 
    const zp = ZegoUIKitPrebuilt.create(kitToken)
    //start call
    zp.joinRoom({
      container:Element,
      scenario:{
        mode:ZegoUIKitPrebuilt.LiveStreaming,
      },
      sharedLinks:[
        {name:"copy Link",
        url:`http://localhost:5173/room/${roomId}`
        }
      ]
    });
  }

  return (
    <div className='myCallContainer' ref={myMeeting} style={{width:'100vw',height:'100vh'}}>

    </div>
  )
}

export default Room