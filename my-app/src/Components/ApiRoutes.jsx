import React from "react";
import axios from "axios";
import { useState, useEffect, useRef } from "react";

function ApiRoutes() {
  const [data, setData] = useState({});
  const [postId, setPostId] = useState(5);
  const [newUserId, setnewUserId] = useState("");
  const [newPostId, setNewPostId] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [deleteId, setDeleteId] = useState("");
  const [patchId, setPatchId] = useState("");
  const [patchTitle, setPatchTitle] = useState("");
  const [patchBody, setPatchBody] = useState("");
  const [clicked, setClicked] = useState({
    get: true,
    post: false,
    delete: false,
    patch: false,
  });
  const getRef = useRef(null);

  function focusGet() {
    setClicked({
      get: true,
      post: false,
      delete: false,
      patch: false,
    });
    getRef?.current?.focus();
  }

  const handleFetch = async () => {
    try {
      const response = await axios.get(
        `https://jsonplaceholder.typicode.com/posts/${postId}`,
      );
      setData(response?.data);
      console.log(response?.data);
    } catch (error) {
      console.error("Error message: ", error?.message);
      console.error("Error status: ", error?.response?.status);
      console.error("Error data: ", error?.response?.data);
    }
  };

  useEffect(() => {
    handleFetch();
  }, [postId]);

  function focusPost() {
    setClicked({
      get: false,
      post: true,
      delete: false,
      patch: false,
    });
  }

  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        `https://jsonplaceholder.typicode.com/posts/`,
        {
          userId: newUserId,
          id: newPostId,
          title: newTitle,
          body: newBody,
        },
      );
      setClicked({
        get: false,
        post: false,
        delete: false,
        patch: false,
      });
      console.log("POST response:", response.data);
    } catch (error) {
      console.error("Error message: ", error?.message);
      console.error("Error status: ", error?.response?.status);
      console.error("Error data: ", error?.response?.data);
    }
  };

  function focusDelete() {
    setClicked({
      get: false,
      post: false,
      delete: true,
      patch: false,
    });
  }

  const deletePost = async () => {
    try {
      const response = await axios.delete(
        `https://jsonplaceholder.typicode.com/posts/${deleteId}`,
      );
      setClicked({
        get: false,
        post: false,
        delete: false,
        patch: false,
      });
      console.log("DELETE response:", response.data);
      console.log("Status:", response.status);
    } catch (error) {
      console.error("Error message: ", error?.message);
      console.error("Error status: ", error?.response?.status);
      console.error("Error data: ", error?.response?.data);
    }
  };
  function focusPatch() {
    setClicked({
      get: false,
      post: false,
      delete: false,
      patch: true,
    });
  }
  const patchPost = async () => {
    try {
      const response = await axios.patch(
        `https://jsonplaceholder.typicode.com/posts/${patchId}`,
        {
          title: patchTitle,
          body: patchBody,
        },
      );

      setClicked({
        get: false,
        post: false,
        delete: false,
        patch: false,
      });

      console.log("PATCH response:", response.data);
      console.log("Status:", response.status);
    } catch (error) {
      console.error("Error message: ", error?.message);
      console.error("Error status: ", error?.response?.status);
      console.error("Error data: ", error?.response?.data);
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold text-gray-800">
          API Routes
        </h1>

        <div className="mb-8 flex flex-wrap gap-3">
          {/* GET BUTTON */}
          <button
            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
            onClick={() => {
              focusGet();
            }}
          >
            Get
          </button>

          {/* POST BUTTON */}
          <button
            className="rounded-lg bg-green-600 px-5 py-3 font-medium text-white transition hover:bg-green-700"
            onClick={() => {
              focusPost();
            }}
          >
            Post
          </button>

          {/* DELETE BUTTON */}
          <button
            className="rounded-lg bg-red-600 px-5 py-3 font-medium text-white transition hover:bg-red-700"
            onClick={() => {
              focusDelete();
            }}
          >
            Delete
          </button>
          {/* PATCH BUTTON */}
          <button
            className="rounded-lg bg-yellow-600 px-5 py-3 font-medium text-white transition hover:bg-yellow-700"
            onClick={() => {
              focusPatch();
            }}
          >
            Patch
          </button>
        </div>
        {/* GET DATA */}
        {clicked.get && (
          <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-blue-700">
              Get Post
            </h2>
            <input
              className="mb-4 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400"
              ref={getRef}
              value={postId}
              type="number"
              placeholder="Enter postId"
              onChange={(e) => {
                console.log(e?.target?.value);
                setPostId(e?.target?.value);
              }}
            />
            <div className="space-y-2 rounded-lg bg-white p-4 shadow-sm">
              <p className="text-gray-700">
                <span className="font-semibold">User Id:</span> {data?.userId}
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">Id:</span> {data?.id}
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">Title:</span> {data?.title}
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">Body:</span> {data?.body}
              </p>
            </div>
          </div>
        )}
        {/* POST DATA */}
        {clicked.post && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-green-700">
              Create Post
            </h2>

            <div className="grid gap-4">
              <input
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-400"
                value={newUserId}
                type="number"
                placeholder="Enter UserId"
                onChange={(e) => {
                  setnewUserId(e?.target?.value);
                }}
              />

              <input
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-400"
                value={newPostId}
                type="number"
                placeholder="Enter PostId"
                onChange={(e) => {
                  setNewPostId(e?.target?.value);
                }}
              />

              <input
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-400"
                value={newTitle}
                placeholder="Enter Title"
                onChange={(e) => {
                  setNewTitle(e?.target?.value);
                }}
              />

              <input
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-400"
                value={newBody}
                placeholder="Enter Body"
                onChange={(e) => {
                  setNewBody(e?.target?.value);
                }}
              />

              <button
                className="mt-2 rounded-lg bg-green-600 px-5 py-3 font-medium text-white transition hover:bg-green-700"
                onClick={() => handleSubmit()}
              >
                Submit
              </button>
            </div>
          </div>
        )}
        {/* DELETE DATA */}
        {clicked.delete && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-red-700">
              Delete Post
            </h2>

            <div className="flex flex-col gap-4 sm:flex-row">
              <input
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-400"
                value={deleteId}
                placeholder="Enter Delete Id"
                onChange={(e) => {
                  setDeleteId(e?.target?.value);
                }}
              />
              <button
                className="rounded-lg bg-red-600 px-5 py-3 font-medium text-white transition hover:bg-red-700"
                onClick={() => deletePost()}
              >
                Submit
              </button>
            </div>
          </div>
        )}
        {/* PATCH DATA */}
        {clicked.patch && (
          <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-yellow-700">
              Update Post
            </h2>

            <div className="flex flex-col gap-4">
              <input
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400"
                value={patchId}
                placeholder="Enter Patch Id"
                onChange={(e) => {
                  setPatchId(e?.target?.value);
                }}
              />

              <input
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400"
                value={patchTitle}
                placeholder="Enter New Title"
                onChange={(e) => {
                  setPatchTitle(e?.target?.value);
                }}
              />

              <input
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400"
                value={patchBody}
                placeholder="Enter New Body"
                onChange={(e) => {
                  setPatchBody(e?.target?.value);
                }}
              />

              <button
                className="rounded-lg bg-yellow-600 px-5 py-3 font-medium text-white transition hover:bg-yellow-700"
                onClick={() => patchPost()}
              >
                Submit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ApiRoutes;
