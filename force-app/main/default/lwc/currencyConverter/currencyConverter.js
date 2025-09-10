import { LightningElement } from 'lwc';
import currencyAsset from '@salesforce/resourceUrl/currencyAsset';
import {countryCodeList} from 'c/countryCode'
import getConvert from '@salesforce/apex/integration_currency_converter.getConvert';

export default class CurrencyConverter extends LightningElement {    logo=currencyAsset+'/currencyConverterAssets/currency.svg';
countryFrom='USD'
countryTo='AUD'
amount='';
result='';
error='';
 options=countryCodeList;
 
 handleChange(event){
const {name,value}=event.target;
this[name]=value;
this.error='';
this.result='';
 }

submithandler(event){
event.preventDefault();
this.convert();
}
 
convert(){
  getConvert( {from1:this.countryFrom,to:this.countryTo}).then(result1=>{
  const jsondata=JSON.parse(result1).conversion_rate;
  const num=jsondata*Number(this.amount);
  const num2= num.toFixed(2);
  this.result=num2;
  }).catch(error=>{
    console.log(error)
    this.error="An error occurred. Please try again..."  
  })
}
}