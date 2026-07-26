import React, { useEffect, useRef, useState } from 'react';
import { AddProfileImage } from '../../../../Functions/DashboardFunctions/AddProfileImage';
import { SelectProfileImage } from '../../../../Functions/DashboardFunctions/SelectProfileImage';
import { DeleteProfileImage } from '../../../../Functions/DashboardFunctions/DeleteProfileImage';
import userImg from '/Images/UserImg.png';
import closeIcon from '../../../../core/Icons/close-circle.svg';
import { Plus, X } from 'lucide-react';
import { ClipLoader } from 'react-spinners';
import { postAddProfileImage } from '../../../../core/Interceptor/Services/DashboardServices/post';
import axios from 'axios';
import UserInfoRenderCountStore from '../../../../StateManagement/UserInfoRenderCountStore';
import { toast } from 'react-toastify';

const ProfileImageOption = ({ userInfo, setProfileImageOptOpenStatus, setProfileInfoRender }) => {
  const { renderCount, setRenderCount } = UserInfoRenderCountStore();

  const [deleteCurrentImgVerificationStatus, setDeleteCurrentImgVerificationStatus] = useState(false);
  const [profileImages, setProfileImages] = useState([]);
  const [selectedProfileImage, setSelectedProfileImage] = useState(userInfo.userImage?.find(item => item.puctureAddress === userInfo.currentPictureAddress)?.id || null)
  const inpRef = useRef(null);

  const [createImgWithAIModalStatus, setCreateImgWithAIModalStatus] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState();
  const [imgPrompt, setImgPrompt] = useState('');

  useEffect(() => {
    const timeoutForUserImages = setTimeout(() => {
      setProfileImages(userInfo.userImage)
    }, 100)
    return () => clearTimeout(timeoutForUserImages)
  }, [userInfo])

  const createImageWithAI = (prompt) => {
    setIsImageLoading(true);
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=120&height=120&nologo=true`;
    setImageUrl(url);
    setIsImageLoading(false);
  }
  const AIImageUrlToFile = async (imageUrl, fileName = 'avatar') => {
    const response = await axios.get(imageUrl, { responseType: 'blob' });
    console.log(response.data)
    const blob = response.data;

    const ext = blob.type.split('/')[1] || 'jpeg';
    const imgFile = new File([blob], `${fileName}. ${ext}`, { type: blob.type });
    const res = await postAddProfileImage(imgFile);
    if (res.data.success === true) {
      setRenderCount(prev => prev + 1);
      setCreateImgWithAIModalStatus(false);
      setImgPrompt('');
      setImageUrl(null);
    }
  }

  return (
    <>
      <div className='w-full h-full pt-35 fixed top-0 right-0 flex justify-center bg-custom-black-2 backdrop-blur-[2px] z-50'>
        <div className='w-200 max-[900px]:w-full h-120 p-5 flex flex-col justify-between items-center bg-white-100 dark:bg-custom-gray-6 shadow-[-2px_2px_8px_0px_#848484] dark:shadow-[-2px_2px_8px_0px_#3D3D3D] rounded-3xl'>
          <div className='w-45 max-[600px]:w-35 h-45 max-[600px]:h-35 relative rounded-3xl'>
            <img src={userInfo.userImage.find(item => item.id === selectedProfileImage)?.puctureAddress || userImg} alt="userImg" className='w-full h-full rounded-3xl' />
            <div onClick={() => {
              if (userInfo.currentPictureAddress) {
                setDeleteCurrentImgVerificationStatus(true)
              }
            }} className={`w-6 h-6 absolute top-0 left-0 bg-white-100 dark:bg-custom-gray-6 ${userInfo.currentPictureAddress ? 'cursor-pointer' : 'opacity-40'} rounded-full`}><img src={closeIcon} alt="closeIcon" className='w-full h-full rounded-full' /></div>
            {deleteCurrentImgVerificationStatus ? (
              <div className='w-120 max-[500px]:w-75 h-90 absolute -top-1 -left-38 max-[600px]:-left-42 max-[500px]:-left-20 p-5 pt-15 flex flex-col justify-between items-center bg-white-200 dark:bg-white-200-dark rounded-2xl z-100'>
                <p className='text-[20px] max-[500px]:text-[17px] font-medium text-custom-gray-1 dark:text-white-400'>آیا از حذف این عکس اطمینان دارید؟</p>
                <img src={userInfo.userImage.find(item => item.id === selectedProfileImage)?.puctureAddress || userImg} alt="userImg" className='w-25 h-25 rounded-3xl opacity-80' />
                <div className='w-full flex justify-between items-center'>
                  <button type='button' onClick={() => {
                    DeleteProfileImage(selectedProfileImage)
                    setRenderCount(prev => prev + 1)
                  }} className='w-20 h-11 text-[14px] text-white-100 font-medium bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-2xl hover:bg-custom-blue-2 hover:text-white-200'>حذف</button>
                  <button type='button' onClick={() => { setDeleteCurrentImgVerificationStatus(false) }} className='w-20 h-11 text-[14px] text-custom-gray-5 dark:text-white-300 font-medium border border-custom-gray-5 dark:border-white-300 transition-all duration-100 cursor-pointer rounded-2xl hover:bg-white-600 dark:hover:bg-custom-gray-1'>انصراف</button>
                </div>
              </div>
            ) : (<></>)}
          </div>
          <div className='w-full flex justify-center items-center gap-2 overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none'>
            <input type="file" name="imageSelector" id="imageSelector" accept='.jpg,.jpeg,.png,.webp' ref={inpRef} onChange={async (e) => {
              // AddProfileImage(e.target.files[0])
              try {
                const response = await postAddProfileImage(e.target.files[0]);
                console.log(response.data);
                if (response.data.success === true) {
                  console.log(response.data.message);
                  setRenderCount(prev => prev + 1)
                }
              } catch (error) {
                console.log("Error Data: ", error.response.data.message);
              }
            }} className='hidden' />
            {profileImages.map((image) => (
              <button type='button' key={image.id} onClick={() => {
                setSelectedProfileImage(image.id)
              }} className={`w-22 h-22 flex justify-center items-center border ${selectedProfileImage === image.id ? 'border-custom-blue-1' : 'border-custom-gray-5'} transition-all duration-100 cursor-pointer rounded-2xl hover:border hover:border-custom-blue-1`}>
                <img src={image.puctureAddress} alt={image.puctureAddress} className='w-full h-full rounded-2xl' />
              </button>
            ))}
            <button type='button' onClick={() => { inpRef.current.click() }} className='w-22 max-[600px]:w-17 h-22 max-[600px]:h-17 flex justify-center items-center bg-white-100 dark:bg-custom-gray-6 text-[70px] max-[600px]:text-[50px] text-custom-gray-5 dark:text-white-300  border border-custom-gray-5 dark:border-white-300 transition-all duration-100 cursor-pointer rounded-2xl hover:bg-white-200 dark:hover:bg-custom-gray-1'><Plus className='w-8 h-8' /></button>
          </div>
          <div className='w-full flex justify-center items-center'>
            {/* <button type='button' onClick={() => { setCreateImgWithAIModalStatus(true) }} className='h-11 px-3 text-[15px] text-white-100 font-medium bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-2xl hover:bg-custom-blue-2 hover:text-white-200'>تولید عکس با AI</button> */}
            {createImgWithAIModalStatus ? (
              <div className='w-full h-full pt-38 fixed top-0 right-0 flex justify-center z-50'>
                <div className='w-170 max-[900px]:w-full h-110 p-5 flex flex-col items-center gap-8 bg-white-100 dark:bg-custom-gray-6 border border-custom-blue-1 shadow-[0px_0px_8px_0px_#848484] dark:shadow-[0px_0px_8px_0px_#3D3D3D] rounded-3xl z-60'>
                  <div className='w-full flex justify-between items-center'>
                    <div className='text-[18px] text-custom-gray-1 dark:text-white-400'>تولید عکس با AI</div>
                    <X onClick={() => {
                      setCreateImgWithAIModalStatus(false)
                      setImgPrompt('')
                      setImageUrl(null)
                    }} className='w-6 h-6 text-black dark:text-white-400 cursor-pointer' />
                  </div>
                  <div className='w-full flex justify-center items-center'>
                    <input type="text" name="imagePromptInp" id="imagePromptInp" placeholder="متن خود را وارد کنید" onChange={(e) => { setImgPrompt(e.target.value) }} className='w-full h-12 pr-2 border border-custom-gray-1 dark:border-white-400 text-custom-gray-6 dark:text-white-400 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
                  </div>
                  <div className='w-full flex justify-center items-center'>
                    {imageUrl && (
                      <>
                        {isImageLoading ? (
                          <ClipLoader className='border-2 border-red-600! border-b-transparent!' size={50} />
                        ) : (
                          <img src={imageUrl} alt="درحال ساختن عکس..." onLoad={() => { setIsImageLoading(false) }} className='w-30 h-30 rounded-2xl' />
                        )}
                      </>
                    )}
                  </div>
                  <div className='w-full flex justify-center items-center gap-8'>
                    <button type='button' onClick={() => { createImageWithAI(imgPrompt) }} disabled={imgPrompt == ''} className={`h-11 px-3 text-[15px] text-white-100 font-medium bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-2xl ${imgPrompt == '' && 'opacity-40'} hover:bg-custom-blue-2 hover:text-white-200`}>تولید عکس</button>
                    <button type='button' onClick={() => { AIImageUrlToFile(imageUrl) }} disabled={!imageUrl} className={`h-11 px-3 text-[15px] text-white-100 font-medium bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-2xl ${!imageUrl && 'opacity-40'} hover:bg-custom-blue-2 hover:text-white-200`}>آپلود عکس</button>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
          <div className='w-full flex justify-between items-center'>
            <button type='button' onClick={() => {
              SelectProfileImage(selectedProfileImage)
              setProfileImageOptOpenStatus(false)
              setRenderCount(prev => prev + 1)
            }} className='w-30 h-11 text-[15px] text-white-100 font-medium bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-2xl hover:bg-custom-blue-2 hover:text-white-200'>انتخاب عکس</button>
            <button type='button' onClick={() => { setProfileImageOptOpenStatus(false) }} className='w-30 h-11 text-[15px] text-custom-gray-5 dark:text-white-300 font-medium border border-custom-gray-5 dark:border-white-300 transition-all duration-100 cursor-pointer rounded-2xl hover:bg-white-200 dark:hover:bg-custom-gray-4'>انصراف</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProfileImageOption;