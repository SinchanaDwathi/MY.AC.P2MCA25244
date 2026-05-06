const axios=require('axios');
const API_URL="http://20.207.122.201/evaluation-service/notifications";
const ACCESS_TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwc2luY2hhbmFkd2F0aGlAZ21haWwuY29tIiwiZXhwIjoxNzc4MDY1MzA2LCJpYXQiOjE3NzgwNjQ0MDYsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI5NjNlMTA2NS0xNzcwLTRjNGQtYWQ1My1kMWVmY2JjMGQ3ZmIiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJzaW5jaGFuYSBkd2F0aGkgcCIsInN1YiI6IjNlYmMzNTRlLTM3ZTctNDBlNC1iMDYwLTU3ZDkzZmQ1MzI0ZSJ9LCJlbWFpbCI6InBzaW5jaGFuYWR3YXRoaUBnbWFpbC5jb20iLCJuYW1lIjoic2luY2hhbmEgZHdhdGhpIHAiLCJyb2xsTm8iOiJteS5hYy5wMm1jYTI1MjQ0IiwiYWNjZXNzQ29kZSI6IlBUQk1tUSIsImNsaWVudElEIjoiM2ViYzM1NGUtMzdlNy00MGU0LWIwNjAtNTdkOTNmZDUzMjRlIiwiY2xpZW50U2VjcmV0IjoiUXBlQndUeEh5VWVKUFJWYSJ9.YhRZvC-FO3WyLH86M9F64qYajNrLtVLbI7qLZd8MOaE";
function getPriority(notification){
    const type=notification.Type?.trim().toLowerCase();
    if(type==="placement") return 3;
    if(type==="result") return 2;
    if(type==="event") return 1;
    return 1;
}
async function processNotifications(){
    try{
        const response=await axios.get(API_URL,{
            headers: {
                Authorization:`Bearer ${ACCESS_TOKEN}`
            }
        });
        let data=response.data;
        console.log("Raw API response:\n",JSON.stringify(data,null,2));
        if(Array.isArray(data)){
        }else if(Array.isArray(data.notifications)){
            data=data.notifications;
        }else if(Array.isArray(data.data)){
            data=data.data;
        }else{
            console.error("Unexpected API response format");
            return;
        }
        console.log("Total Notifications:",data.length);
        const unread=data.filter(n=>n.read===false||n.read===undefined);
        console.log("Unread Notifications:",unread.length);
        const scored=unread.map(n=>{
            console.log("Type value:",n.Type);
            return{
            ...n,
            priority:1
            };
        });
        scored.sort((a,b)=>{
            if(b.priority!==a.priority){
                return b.priority-a.priority;
            }
        return new Date(b.Timestamp)-new Date(a.Timestamp);
    });
    const top10=scored.slice(0,10);
    console.log("\n TOP 10 IMPORTANT NOTIFICATIONS:\n");
    top10.forEach((n,i)=> {
        console.log(`${i+1}.[${n.Type}]${n.Message}|Priority:${n.priority}`);
        });
    }catch(error){
        console.error("Error fetching notifications:",error.message);
    }
}
processNotifications();
    