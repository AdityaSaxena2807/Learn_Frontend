import axios from "axios";

const fetchDatabase = async () => {
  try {
    const response = await axios.get("/database.json");
    localStorage.setItem("userDetails", JSON.stringify(response?.data));
    return response?.data;
  } catch (error) {
    console.error("Error message: ", error?.message);
    console.error("Error status: ", error?.response?.status);
    console.error("Error data: ", error?.response?.data);
    return null;
  }
};

export default fetchDatabase;
