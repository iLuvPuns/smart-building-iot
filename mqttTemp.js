const mqtt = require("mqtt");

let temp = 0;

const client = mqtt.connect(`mqtt://${process.env.MQTT_SERVER}:1883`);

client.on("connect", () => {
  console.log("MQTT client connected");
  client.subscribe("json/Room monitoring/mclimate-co2-sensor:1");
});

client.on("message", (topic, msg) => {
  try {
    const jsonMsg = JSON.parse(msg.toString());
    if (jsonMsg.object?.sensorTemperature !== undefined) {
      temp = jsonMsg.object.sensorTemperature;
    }
  } catch (err) {
    console.error("Failed to parse MQTT message:", err.message);
  }
});

module.exports = { getTemp: () => temp };