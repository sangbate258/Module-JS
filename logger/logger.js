import {TYPE_ERROR} from '../constant.js'
function logger(log, type = TYPE_ERROR){
    console[type](log);
}

export default logger;