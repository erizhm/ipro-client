import axios from 'axios'

const http = axios.create({
  baseURL: 'https://bucinhub.onrender.com'
});

export default http