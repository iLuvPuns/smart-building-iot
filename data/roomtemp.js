import mqtt from 'mqtt';
let temp=0;
const client=mqtt.connect(`tcp://${process.env.MQTT_SERVER}:1883`);
client.on("connect",async()=>{
    console.log("MQTT client connected")
    client.subscribe("json/Room monitoring/mclimate-co2-sensor:1");

});
client.on("message",(topic,msg)=>{
    const jsonMsg=JSON.parse(msg);
    temp=jsonMsg.object.sensorTemperature;

});