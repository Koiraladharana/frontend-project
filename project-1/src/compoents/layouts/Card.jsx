const data= ["Ram", "Hari", "Gita", "Sita", "Shyam"];

let nameList = data.map((name)=>{
  return <Card username={name} />
});

function Card(props){
    return <li>{props.username}</li>;
};

export function Display(){
    return <ul>{nameList}</ul>
}