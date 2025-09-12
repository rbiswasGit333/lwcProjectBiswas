import { LightningElement } from 'lwc';
import mountainLogo from '@salesforce/resourceUrl/mountainLogo'; 

export default class PortfolioPersonalDetails extends LightningElement {
MOUNTAINEER = mountainLogo;

    han(){
            window.open('https://drive.google.com/uc?export=download&id=1_DxC8bEKY3t_QjznIA-A1N6KhgCUScVo','_blank')
    }
}