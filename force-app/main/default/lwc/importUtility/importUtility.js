import { LightningElement } from 'lwc';
import MY_LOGO from '@salesforce/resourceUrl/myLogo';
import LABEL  from '@salesforce/label/c.label1';
import MYSVG from '@salesforce/resourceUrl/mysvg';
import DEVICE_INFO from '@salesforce/client/formFactor';
import USER_INFO from '@salesforce/user/Id';
import LOCALE from '@salesforce/i18n/locale';
import LANGUAGE from '@salesforce/i18n/lang';
import CURRENCY from '@salesforce/i18n/currency';
export default class ImportUtility extends LightningElement {
    myLogo=MY_LOGO;
    la=LABEL;
    mysvg1=MYSVG;
    device_info=DEVICE_INFO;
    user_info=USER_INFO;
    locale=LOCALE;
    language=LANGUAGE;
    currency=CURRENCY;
    
}
