import React from "react";
import { useState, useRef } from "react";
import caution from "/src/assets/icon-info.svg";
import uploadIcon from "/src/assets/icon-upload.svg";
import useMutationPost from "@/hooks/NewPost";

function Dashboard() {
  const [file, setFiles] = useState([]);
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState({});
  const [isValid, setFileValid] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category_id: "",
    featured_image: null,
  });
  const { mutate: NewPost, isPending } = useMutationPost();

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.target === e.currentTarget) {
      setIsDragging(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleSingleFile = (file) => {
    const maxSizeKB = 500;
    let isValid = true;
    setErrorMessage("");

    if (!file.type.startsWith("image/")) {
      isValid = false;
      alert("Only image files are allowed.");
    }

    if (file.size > maxSizeKB * 1024) {
      isValid = false;
      alert(`File "${file.name}" is too large. Max size is ${maxSizeKB}KB.`);
    }

    setFileValid(isValid);
    console.log("File is valid:", isValid);

    if (isValid) {
      setFiles([file]);
      setPreview(URL.createObjectURL(file));
      console.log("Accepted file:", file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles.length > 0) {
      handleSingleFile(droppedFiles[0]);
    }
  };

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles.length > 0) {
      handleSingleFile(selectedFiles[0]);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (errors[e.target.name]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [e.target.name]: "",
      }));
    }
  };

  const validateFormData = () => {
    let newErrors = {};
    let isValid = true;

    if (!formData) {
      alert(`Input is needed for submission!`);
    }

    if (!formData.title) {
      newErrors.title = "Title is required to write a new post";
      isValid = false;
    } else if (formData.title.length < 5) {
      newErrors.title = "Title too Short";
      isValid = false;
    }

    if (!formData.category_id) {
      newErrors.category_id = "You must Select one to submit";
      isValid = false;
    }

    if (!formData.content) {
      newErrors.content = "Content is required to Post";
      isValid = false;
    } else if (formData.content.length < 10) {
      newErrors.content = "Please make your content longer";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateFormData()) {
      NewPost({ post: { ...formData, featured_image: file[0] ?? null } });
    }
  };

  if (isPending)
    return (
      <>
        <div className=" mt-9 ml-9 size-12 rounded-full bg-conic-180 from-red-400 to-stone-400 animate-spin flex items-center justify-center">
          <div className="size-8 bg-white rounded-full"></div>
        </div>
      </>
    );

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className=" p-5 flex rounded-xl  flex-col justify-evenly gap-3">
        <fieldset className="w-full flex flex-col gap-1.5">
          {" "}
          <label htmlFor="avatar" className="text-2xl text-gray-500 font-light">
            Upload Image
          </label>
          {/* Drag and drop zone */}
          <div
            className={`outline-zinc-500 p-2 relative w-full hover:outline-offset-4 hover:outline-solid outline-1  bg-stone-700/10 h-40 rounded-2xl flex justify-center items-center flex-col border border-dashed ${
              isDragging
                ? "outline-dashed outline-1 outline-offset-4 border-zinc-300 border-solid "
                : "border-zinc-300"
            }`}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={handleButtonClick}>
            <div className="inset-0 relative flex justify-center items-center size-34 bg-zinc-300/10 rounded-xl ">
              <img
                src={preview ? preview : uploadIcon}
                className={`absolute top-1.5 ${
                  preview ? "size-34 object-cover rounded-xl" : "size-10"
                } `}
                alt=""
              />

              {preview && (
                <div>
                  <button
                    className={`text-gray-200 absolute -bottom-10 left-[50%] -translate-x-[50%]  hover:text-red-500 font-Inconsolata font-bold hover:underline z-20 `}>
                    Change
                  </button>
                </div>
              )}
            </div>
            {!preview && (
              <span className=" font-Inconsolata text-lg text-center text-nowrap font-light text-zinc-400 py-2 flex gap-4 items-center">
                {isDragging
                  ? "Drop files here!"
                  : "Drag and drop or click to upload"}
              </span>
            )}
            <input
              type="file"
              onChange={handleFileSelect}
              ref={fileInputRef}
              name="avatar"
              className="h-10 border opacity-0 outline-dashed bg-purple-700/10 rounded-2xl "
            />
          </div>
          <p className="flex items-center gap-2.5">
            <img src={caution} alt="" />
            <span
              className={`${
                isValid ? "text-zinc-400" : " text-red-400"
              } font-normal text-sm`}>
              Upload your photo (JPG or PNG, max size: 500KB).
            </span>
          </p>
        </fieldset>
        <fieldset className="flex flex-col gap-1.5">
          <label
            htmlFor="category_id"
            className="text-2xl text-gray-500 font-light">
            {" "}
            Category
          </label>
          <select
            name="category_id"
            onChange={handleChange}
            value={formData.category_id}
            id="category_id"
            className={`transition-all duration-150 ease-out hover:shadow-md shadow-gray-300 h-10 px-3 rounded-2xl border outline-none focus:ring-stone-400 text-stone-500`}>
            <option value="">select</option>
            <option value={1}>Technology</option>
            <option value={2}>Health</option>
            <option value={3}>Education</option>
            <option value={4}>Business</option>
            <option value={5}>Lifestyle</option>
            <option value={6}>Travel</option>
            <option value={7}>Food</option>
            <option value={8}>Entertainment</option>
            <option value={9}>Sport</option>
            <option value={10}>Science</option>
            <option value={11}>Politics</option>
            <option value={12}>Fashion</option>
            <option value={13}>Art</option>
            <option value={14}>History</option>
            <option value={15}>Philosophy</option>
            <option value={16}>Religion</option>
          </select>{" "}
          {errors.category_id && (
            <p className="text-sm text-red-400 font-light">
              {errors.category_id}
            </p>
          )}
        </fieldset>
        <fieldset className="flex flex-col gap-1.5">
          <label htmlFor="title" className="text-2xl text-gray-500 font-light">
            Title
          </label>
          <input
            type="text"
            onChange={handleChange}
            value={formData.title}
            name="title"
            id="title"
            className="border p-2.5 border-gray-400 rounded-2xl outline-none transition-all duration-150 ease-out hover:shadow-md shadow-gray-300 text-gray-500"
          />
          {errors.title && (
            <p className="text-sm text-red-400 font-light">{errors.title}</p>
          )}
        </fieldset>
        <fieldset className="flex flex-col gap-1.5">
          <label
            htmlFor="content"
            className="text-2xl text-gray-500 font-light">
            Message
          </label>
          <textarea
            autoComplete="false"
            name="content"
            onChange={handleChange}
            value={formData.content}
            id="content"
            className="border p-2.5 border-gray-400 h-52 rounded-2xl outline-none transition-all duration-150 ease-out hover:shadow-md shadow-gray-300 text-gray-500"></textarea>
          {errors.content && (
            <p className="text-sm text-red-400 font-light">{errors.content}</p>
          )}
        </fieldset>
        <button
          type="submit"
          className="w-44 text-gray-50 h-12 rounded-lg bg-gradient-to-r from-stone-700 to-stone-500 flex justify-center items-center text-2xl hover:brightness-110 active:brightness-95">
          Submit
        </button>
      </form>
    </>
  );
}

export default Dashboard;
