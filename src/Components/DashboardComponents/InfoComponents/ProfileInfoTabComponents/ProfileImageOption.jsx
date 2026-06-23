import React, { useEffect, useRef, useState } from 'react';
import { AddProfileImage } from '../../../../Functions/DashboardFunctions/AddProfileImage';
import { SelectProfileImage } from '../../../../Functions/DashboardFunctions/SelectProfileImage';
import { DeleteProfileImage } from '../../../../Functions/DashboardFunctions/DeleteProfileImage';
import userImg from '/Images/UserImg.png';
import closeIcon from '../../../../core/Icons/close-circle.svg';

const ProfileImageOption = ({ userInfo, setProfileImageOptOpenStatus, setProfileInfoRender }) => {
  const [deleteCurrentImgVerificationStatus, setDeleteCurrentImgVerificationStatus] = useState(false);
  const [profileImages, setProfileImages] = useState([]);
  const [selectedProfileImage, setSelectedProfileImage] = useState(userInfo.userImage.find(item => item.puctureAddress === userInfo.currentPictureAddress)?.id || null)
  // console.log(selectedProfileImage)
  const inpRef = useRef(null);
  useEffect(() => {
    const timeoutForUserImages = setTimeout(() => {
      setProfileImages(userInfo.userImage)
    }, 100)
    return () => clearTimeout(timeoutForUserImages)
  }, [userInfo])
  return (
    <>
      <div className='w-full h-full pt-40 fixed top-0 right-0 flex justify-center bg-custom-black-2 backdrop-blur-[2px] z-50'>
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
                    DeleteProfileImage(userInfo.currentPictureAddress)
                    setProfileInfoRender(prev => prev + 1)
                  }} className='w-20 h-11 text-[14px] text-white-100 font-medium bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-2xl hover:bg-custom-blue-2 hover:text-white-200'>حذف</button>
                  <button type='button' onClick={() => { setDeleteCurrentImgVerificationStatus(false) }} className='w-20 h-11 text-[14px] text-custom-gray-5 dark:text-white-300 font-medium border border-custom-gray-5 dark:border-white-300 transition-all duration-100 cursor-pointer rounded-2xl hover:bg-white-600 dark:hover:bg-custom-gray-1'>انصراف</button>
                </div>
              </div>
            ) : (<></>)}
          </div>
          <div className='w-full flex justify-center items-center gap-2'>
            <input type="file" name="imageSelector" id="imageSelector" accept='.jpg,.jpeg,.png,.webp' ref={inpRef} onChange={(e) => {
              AddProfileImage(e.target.files[0])
              setProfileInfoRender(prev => prev + 1)
            }} className='hidden' />
            {profileImages.map((image) => (
              <button type='button' key={image.id} onClick={() => {
                setSelectedProfileImage(image.id)
              }} className={`w-22 h-22 flex justify-center items-center border ${selectedProfileImage === image.id ? 'border-custom-blue-1' : 'border-custom-gray-5'} transition-all duration-100 cursor-pointer rounded-2xl hover:border hover:border-custom-blue-1`}>
                <img src={image.puctureAddress} alt={image.puctureAddress} className='w-full h-full rounded-2xl' />
              </button>
            ))}
            <button type='button' onClick={() => { inpRef.current.click() }} className='w-22 max-[600px]:w-17 h-22 max-[600px]:h-17 flex justify-center items-center bg-white-100 dark:bg-custom-gray-6 text-[70px] max-[600px]:text-[50px] text-custom-gray-5 dark:text-white-300  border border-custom-gray-5 dark:border-white-300 transition-all duration-100 cursor-pointer rounded-2xl hover:bg-white-200 dark:hover:bg-custom-gray-1'>+</button>
          </div>
          <div className='w-full flex justify-between items-center'>
            <button type='button' onClick={() => {
              SelectProfileImage(selectedProfileImage)
              setProfileImageOptOpenStatus(false)
              setProfileInfoRender(prev => prev + 1)
            }} className='w-30 h-11 text-[15px] text-white-100 font-medium bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-2xl hover:bg-custom-blue-2 hover:text-white-200'>تایید عکس</button>
            <button type='button' onClick={() => { setProfileImageOptOpenStatus(false) }} className='w-30 h-11 text-[15px] text-custom-gray-5 dark:text-white-300 font-medium border border-custom-gray-5 dark:border-white-300 transition-all duration-100 cursor-pointer rounded-2xl hover:bg-white-200 dark:hover:bg-custom-gray-4'>انصراف</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProfileImageOption;