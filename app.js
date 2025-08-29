// import logger from './logger/index.js'
import {logger2} from './logger/index.js'
// import {TYPE_ERROR, TYPE_LOG, TYPE_WARN} from './constant.js' // cách export 1 (ko có default)
import * as constants from './constant.js' //Cách export 2 

logger2("hello world!",constants.TYPE_ERROR);//constants giờ là một object