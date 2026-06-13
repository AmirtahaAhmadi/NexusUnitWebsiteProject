import React, { useEffect, useState } from "react";
import Disslike from "../../icons/DislikeFalse";
import { AddCourseDissLikeCall } from "../../core/Interceptor/Services/AddCourseDissLinke/AddCourseDissLikeCall";
import DisslikeFalse from "../../icons/DislikeFalse";
import DisslikeTrue from "../../icons/DisslikeTrue";
import { useFetcher } from "react-router-dom";
import { DeleteCourseDissLikeCall } from "../../core/Interceptor/Services/AddCourseDissLinke/DeleteCourseDissLikeCall";
import { AddCourseLikeCall } from "../../core/Interceptor/Services/AddCourseLike/AddCourseLikeCall";
import LikeFalse from "../../icons/LikeFalse";
import LikeTrue from "../../icons/LikeTrue";
const ProductDetailDislike = ({
  disslikecount,
  courseId,
  currentUserDissLike,
  likecount,
  currentUserLike
}) => {
  const [isUserDissike, setisUserDissike] = useState(false);

  const [disslikeCounter, setdisslikeCounter] = useState();

  const [isUserLike,setisuserLike] = useState(false)

  const [likeCounter,setlikeCounter] = useState()

  const DissLikeHandler = async () => {
    const result = await AddCourseDissLikeCall(courseId);
    if (result === 2){
      setdisslikeCounter((pre) => pre + 1)
      
    } ;

    if (result || result.data.success) {
      setisUserDissike(true);
      setisuserLike(false)
      setlikeCounter((pre)=> pre - 1)
    }
  }


  const DisslikeDeleteHandler = async () => {
    const result = await DeleteCourseDissLikeCall(courseId);
    if (result === 2){
      setdisslikeCounter((pre) => pre - 1)
      
    } ;

    if (result || result.data.success) {
      setisUserDissike(false);
    }
  };



  const LikeHandler = async()=>{
    const result = await AddCourseLikeCall(courseId)
     if (result === 2){
     setlikeCounter((pre) => pre + 1)
      
    } ;

    if (result || result.data.success) {

      setisuserLike(true)
       setisUserDissike(false);
      setdisslikeCounter((pre)=> pre - 1)
    }
  }







  useEffect(() => {
    setisUserDissike(currentUserDissLike);
    setdisslikeCounter(disslikecount);
    
    setisuserLike(currentUserLike)
    setlikeCounter(likecount)

  }, [currentUserDissLike]);

  return (
    <div className="flex gap-2">



       <div
        onClick={()=>{
              if(!isUserLike){
                    LikeHandler()

              }


        }}
       
       
       
       className="flex  p-1 justify-center items-center gap-1.5 pt-2  group cursor-pointer  bg-[#ECEFF1] rounded-[50px] w-[83px]">
                    <div  className="group-hover:-translate-y-1 pb-2 group-hover:-rotate-20 transition-all">
                    {isUserLike ? <LikeTrue/> : <LikeFalse/> } 
                    </div>
                    <div>{likeCounter}</div>
        </div>







    <div className="flex  p-1 bg-[#ECEFF1] gap-1.5 pt-2 justify-center group items-center  cursor-pointer  rounded-[50px] w-[83px]">
      <div
        onClick={() => {
          if (isUserDissike) {
            DisslikeDeleteHandler();
          } else {
            DissLikeHandler();
          }
        }}
        className="group-hover:-translate-y-1 pt-1 group-hover:rotate-20 transition-all">
        {isUserDissike ? <DisslikeTrue /> : <DisslikeFalse />}
      </div>
      <div className="">{disslikeCounter}</div>
    </div></div>
  );
};

export default ProductDetailDislike;
