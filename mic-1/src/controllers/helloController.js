import { getHelloFromMic2 } from "../services/mic2Service.js";

export const sayHello = async (req, res) => {
  const mic2Response = await getHelloFromMic2();
  res.json({
    message: "Hello from mic-1!",
    mic2: mic2Response.message
  });
};
