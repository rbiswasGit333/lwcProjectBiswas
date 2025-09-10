import { LightningElement, wire } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';
import { getObjectInfo } from 'lightning/uiObjectInfoApi';
import PRIORITY from '@salesforce/schema/Case.Priority';
import SUBJECT from '@salesforce/schema/Case.Subject';
import ORIGIN from '@salesforce/schema/Case.Origin';
import STATUS from '@salesforce/schema/Case.Status';
import CASE_OBJECT from '@salesforce/schema/Case';

export default class CreatRecordWithoutLDS extends LightningElement {
    Priority;

    Subject;
    Origin;
    Status;
    caseRecordTypeId;
    //
    @wire(getObjectInfo, { objectApiName: CASE_OBJECT }) caseinfo({ data, error }) { // it runs everytime when page load.
        // Actully here caseinfo stores the data of the Case Object
        if (data) {
            // data.recordTypeInfos - --> its a Object   
            Object.keys(data.recordTypeInfos).forEach((i) => {
                if ((data.recordTypeInfos[i].name == 'Master')) {
                    this.caseRecordTypeId = data.recordTypeInfos[i].recordTypeId;
                }
            }
            )
        }
    }


    get priorityOptions() {
        return [
            { label: 'High', value: 'High' }, // this value will go to --> event.detail.value , no matter what value you
            { label: 'Medium', value: 'Medium' },// given in the html comobox --> value
            { label: 'Low', value: 'Low' }
        ]
    }
    get OriginOptions() {
        return [
            { label: 'Phone', value: 'Phone' },
            { label: 'Email', value: 'Email' },
            { label: 'Web', value: 'Web' }
        ]
    }
    get StatusOptions() {
        return [
            { label: 'New', value: 'new' },
            { label: 'Working', value: 'Working' },
            { label: 'Escalated', value: 'Escalated' }
        ]
    }
    handlePriority(event) {
        this.Priority = event.detail.value;
        console.log(event.detail.value);

    }

    handleStatus(event) {
        this.Status = event.detail.value;
    }

    handleOrigin(event) {
        this.Origin = event.detail.value;
        console.log(event.detail.value);
    }

    handleSubject(event) {
        this.Subject = event.detail.value;
    }

    async handleSubmit() {
        const fields = {};
        fields[SUBJECT.fieldApiName] = this.Subject;
        fields[PRIORITY.fieldApiName] = this.Priority;
        fields[ORIGIN.fieldApiName] = this.Origin;
        fields[STATUS.fieldApiName] = this.Status;
        console.log(SUBJECT.fieldApiName);
        const recordInput = { apiName: CASE_OBJECT.objectApiName, fields };
        console.log(recordInput);

        try {
            const record = await createRecord(recordInput);
            alert('Case is created successfully :' + record.id);
            console.log(record);
        } catch (error) {
            alert('Somthing went wrong :' + error.body.message);
        }


    }
}




