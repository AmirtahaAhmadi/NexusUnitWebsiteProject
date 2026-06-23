import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { AddFavoriteNewsCall } from "../../../apiCore/post/Add&deleteFavoriteNews/AddFavoriteNewsCall";
import Hearts from "../../../icons/Hearts";
import { CheckFavoriteNews } from "../../../apiCore/post/Add&deleteFavoriteNews/CheckFavoriteNews";
import { GetMyfavoriteNewsCall } from "../../../apiCore/post/Add&deleteFavoriteNews/GetMyFavoriteNewsCall";
import { DeleteFavoriteNewsCall } from "../../../apiCore/post/Add&deleteFavoriteNews/DeleteNewsFavoriteCall";
import { NewsBlogDetail } from "../../../core/Interceptor/Services/BlogDetailsServices/get";
import { GetBlogByid } from "../../../apiCore/post/Add&deleteFavoriteNews/GetBlogById";
const NewsFavorite = ({ ID }) => {

  const [newId, setNewid] = useState();
  const [getCheckthisNews, setCheckthisNews] = useState();
  const [HeartState, setHeartState] = useState(false);
  

  useEffect(() => {
   setNewid(ID);

  }, [ID]);

    const checkfav = async(newId)=>{
      const result = await CheckFavoriteNews(newId)
      setCheckthisNews(result)


  }

useEffect(()=>{



  checkfav(newId);

},[newId,HeartState])


  const [Finished, setFinished] = useState(false);

const addOrDelete = async () => {

  if(!HeartState){    
    const reslut = await AddFavoriteNewsCall(newId);
    console.log(reslut)

    if(reslut){
      setHeartState(true)
    }

  }
  
  if(HeartState) {
    const reslut2 = await DeleteFavoriteNewsCall(getCheckthisNews.favoriteId);
    console.log(getCheckthisNews);

    if(reslut2){
      setHeartState(false)
    }

  }

};





  useEffect(()=>{
    if(getCheckthisNews){
      setHeartState(true)
    }else{setHeartState(false)}


  },[getCheckthisNews])

  return (
    <div
      onClick={() => {
        addOrDelete(newId);
      }}
      className="  flex w-fit items-center rounded-3xl right-3 cursor-pointer top-3 bg-[#FFFFFF] py-2 px-3 gap-1 border border-red-700">
      <div className="w-6 select-none  ">
        <Hearts state={HeartState} />
      </div>
      <div className="text-khoshRed">12</div>
    </div>
  );
};

export default NewsFavorite;
