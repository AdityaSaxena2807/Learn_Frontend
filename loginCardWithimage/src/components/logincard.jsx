import { useState } from "react";
import ImageWithText from "./ImageWithText";

export default function Logincard() {
  const [language, setLanguage] = useState("");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");

  const handleClick = (e) => {
    e.preventDefault();
    console.log("Email: ", email, "\nPassword: ", pwd);
  };

  return (
    <div className="flex h-full w-3/8 justify-center items-center">
      <div className="flex-2 max-w-3/6 w-full bg-white rounded-l-3xl shadow-xl p-8 h-[70%] text-black flex flex-col items-center justify-center position: relative">
        <div className="mb-30  ">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full max-w-1/3 position: absolute top-2 right-2 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none "
          >
            <option value="" disabled>
              Select a language
            </option>
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
            <option value="German">German</option>
          </select>
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
          Bonjour!
        </h1>

        <h4 className="text-center text-gray-600 mb-8">
          Hello in Spanish is written like this
        </h4>

        <form onSubmit={handleClick} className="space-y-5 w-full max-w-md">
          <input
            className="w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-3 text-sm text-black placeholder-gray-500 outline-none"
            value={email}
            type="text"
            placeholder="Email Address"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-3 text-sm text-black placeholder-gray-500 outline-none"
            value={pwd}
            type="password"
            placeholder="Password"
            onChange={(e) => setPwd(e.target.value)}
          />

          <input
            className="w-full rounded-lg bg-black py-3 text-sm font-semibold text-white cursor-pointer transition hover:bg-gray-800"
            type="submit"
            value="Submit"
          />
        </form>
      </div>
      <div className="shrink-0 max-w-3/6 w-full h-[70%] rounded-r-3xl shadow-xl">
        <ImageWithText />
      </div>
    </div>
  );
}
