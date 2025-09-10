import { LightningElement,api } from 'lwc';

export default class NoteAppendHtml extends LightningElement {
    _result;
    loaded;
    @api
    get result(){
        return this._result;
    }
    set result(data){      //when first time data comes loaded is false and if                            
        this._result=data; // condition will be false renderedCallback will be called
        if(this.loaded){        //when data comes second time loaded is true 
            this.showHtmlAsReadable();  // now  showHtmlAsReadable will be called
        }
    }

    renderedCallback(){
        if(this._result && !this.loaded)
        this.showHtmlAsReadable();
    }

    showHtmlAsReadable(){
       const container= this.template.querySelector('.cotainer')
        if(container){
            container.innerHTML=this._result;
            this.loaded=true;
        }
    }
}