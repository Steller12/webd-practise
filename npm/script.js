var moment = require('moment');
var uniq=require('uniq');

var mydate=new Date();
var formateddate= moment(mydate).format('LL');
var mylist=[1,1,1,1,3,3,4,4,5,6,4,4,7];
var updatedlist=uniq(mylist);
console.log(updatedlist);
console.log(formateddate);