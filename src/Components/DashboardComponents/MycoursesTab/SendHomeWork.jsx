import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { AddExerciseFileCallst2 } from '../../../core/Interceptor/Services/UserHomeWork/AddHomeworkStap2';

const SendHomeWork = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      toast.error("لطفاً ابتدا فایل را انتخاب کنید");
      return;
    }

    try {
      setLoading(true);
   
      await AddExerciseFileCallst2(id, files);
      
      toast.success("فایل با موفقیت آپلود شد");
      navigate(-1);
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("خطا در آپلود فایل");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 flex flex-col items-center justify-center min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <div className="w-full max-w-md p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
        <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-gray-100">ارسال فایل تکلیف</h2>
        
        <input 
          type="file" 
          multiple 
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-gray-700 dark:file:text-gray-200"
        />

        {/* <div className="mt-4">
          {files.map((f, i) => (
            <p key={i} className="text-xs text-gray-500 dark:text-gray-400 truncate">{f.name}</p>
          ))}
        </div> */}

        <button
          onClick={handleUpload}
          disabled={loading}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl disabled:bg-gray-400 transition-all"
        >
          {loading ? "در حال آپلود..." : "ارسال"}
        </button>
      </div>
    </div>
  );
};

export default SendHomeWork;
