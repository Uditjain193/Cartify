import React, { useState } from "react";

const ChangeAddress = ({ setaddress, setismodalopen }) => {
  const [newaddress, setnewaddress] = useState("");
  function onclose() {
    setaddress(newaddress);
    setismodalopen(false);
  }
  return (
    <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <h1 className="font-bold mb-6">Change Address</h1>
        <input
          type="text"
          className="border p-2 rounded w-full mb-4"
          onChange={(e) => setnewaddress(e.target.value)}
        />
        <div className="flex justify-end">
          <button
            className="bg-gray-500 text-white py-2 px-4 rounded mr-2"
            onClick={() => setismodalopen(false)}
          >
            Cancel
          </button>
          <button
            className="bg-blue-500 text-white py-2 px-4 rounded"
            onClick={() => onclose()}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChangeAddress;
