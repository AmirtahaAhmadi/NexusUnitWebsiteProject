import React, { useEffect, useState } from 'react';
import { GetMyCourses } from '../../../core/Interceptor/Services/DashboardInfoServicess/get';

const OverviewTab = ({ userInfo }) => {
  console.log(userInfo);
    const [Courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const fetchCourses = async (pageNumber ) => {
      setIsLoading(true);
  
      try {
        const response = await GetMyCourses({
                pageNumber: pageNumber,

        });
        console.log("دیتا:",response.data);
  
        setCourses(response.data);
  
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
     useEffect(() => {
        fetchCourses();
      }, []);
      
  
  return (

    <div>OverviewTab</div>
  )
}

export default OverviewTab;