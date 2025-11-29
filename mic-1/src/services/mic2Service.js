import axios from "axios";

const MIC2_BASE_URL = process.env.MIC2_URL || "http://localhost:4000";

export const getHelloFromMic2 = async () => {
  try {
    const res = await axios.get(`${MIC2_BASE_URL}/api/hello`);
    return res.data;
  } catch (error) {
    console.error("Error calling mic-2:", error.message);
    return { message: "mic-2 not reachable" };
  }
};
