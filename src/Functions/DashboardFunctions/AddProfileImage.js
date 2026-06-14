import { postAddProfileImage } from "../../core/Interceptor/Services/DashboardServices/post";

export const AddProfileImage = async (imageAddress) => {
  try {
    const response = await postAddProfileImage(imageAddress);
    console.log(response);
    if (response.data.success === true) {
      console.log(response.data.message);try {
                      const response = await postAddProfileImage(e.target.value);
                      console.log(response)
                      if (response.data.success === true) {
                        console.log(response.data.message)
                      }
                    } catch (error) {
                      if (error.response) {
                        console.log('Error Data: ', error.response.data)
                        if (error.response.data.success === false) {
                          console.log(error.response.data.message)
                        } else {
                          console.log('خطایی رخ داده است')
                        }
                      } else if (error.request) {
                        console.log('خطا در ارتباط با سرور لطفا اینترنت خود را بررسی کنید')
                      } else {
                        console.error(error)
                      }
                    }
                    finally {
                      console.log('');
                    }
    }
  } catch (error) {
    if (error.response) {
      console.log("Error Data: ", error.response.data);
      if (error.response.data.success === false) {
        console.log(error.response.data.message);
      } else {
        console.log("خطایی رخ داده است");
      }
    } else if (error.request) {
      console.log("خطا در ارتباط با سرور لطفا اینترنت خود را بررسی کنید");
    } else {
      console.error(error);
    }
  } finally {
    console.log("");
  }
};
