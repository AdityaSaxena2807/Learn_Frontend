import { useState, useEffect } from "react";
import { Input, Button } from "antd";
import axios from "axios";

function Weather() {
  const [temp, setTemp] = useState("");
  const [data, setData] = useState({});
  const [city, setCity] = useState("Jaipur");

  const handleFetchData = async () => {
    try {
      const response = await axios.get(
        `https://api.weatherapi.com/v1/current.json?key=ed042b829a2a40bba7951739261603&q=${city}`,
      );
      setData(response?.data);
    } catch (error) {
      console.error("Error message: ", error?.message);
      console.error("Error status: ", error?.response?.status);
      console.error("Error data: ", error?.response?.data);
    }
  };

  useEffect(() => {
    handleFetchData();
  }, [city]);

  return (
    <>
      <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl bg-white shadow-lg p-6 space-y-6">
          <h1 className="text-3xl font-bold text-center text-slate-800">
            Weather App
          </h1>

          <div className="flex gap-3">
            <Input
              type="text"
              placeholder="Enter City Name"
              value={temp}
              onChange={(e) => setTemp(e.target.value)}
              className="flex-1 rounded-xl border border-slate-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <Button onClick={() => setCity(temp)}>Search</Button>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 shadow-sm">
            <p className="text-lg font-semibold text-slate-700">
              Location:{" "}
              <span className="font-normal">
                {data?.location?.country || "--"}
              </span>
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-700">
              Temperature:{" "}
              <span className="font-normal">
                {data?.current?.temp_c ?? "--"}°C
              </span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Weather;
