import axios from "axios";

const axiosInstance = axios.create({
    baseURL : 'https://www.random.org/strings'
})


export default axiosInstance