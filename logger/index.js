//index.js ở đây đóng vai trò là một file trung gian để app.js import logger.js ra
// export { default /*default ở đây chính là logger*/  } from './logger.js'
//Giả sử logger không phải export default thì:
export {default as logger2} from './logger.js';