import { useState } from "react";

export default function CommentSection() {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  return (
    <div className="w-full">
      <form onSubmit="#" className="flex gap-2 flex-col p-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="نظر جدید..."
          className="flex-1 border border-gray-300 rounded-md px-3 bg-white min-h-[100px] p-5
                     outline-none focus:outline-none
                     ring-0 focus:ring-0 focus:ring-offset-0
                     focus:text-SmalText text-[14px]  "
        />
        <button className="h-10 px-4 rounded-[80px] text-white bg-BlueForSomeicons border-0 mx-auto  w-[84px]">
          ارسال
        </button>
      </form>
    </div>
  );
}