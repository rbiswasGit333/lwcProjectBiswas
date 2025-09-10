import { LightningElement } from 'lwc';

export default class PortfolioEducation extends LightningElement {
 educationdata=[{
    education:'Master of Science (M.Sc.) in Physics',
    institute:'Kurukshetra University',
    year:'2021'},{
    education:'Bachelor of Science (B.Sc.) in Physics',
    institute:'University of Delhi',
    year:'2019'},{
    education:'Higher Secondary School (12th)',
    institute:'UP Board',
    year:'2014'},{
    education:'Secondary School (10th)',
    institute:'UP Board',
    year:'2012'}]

    columns=[{ label: 'Education', fieldName: 'education', type: 'text' },
    { label: 'Institution Name', fieldName: 'institute', type: 'text' },
    { label: 'Passing Year', fieldName: 'year', type: 'text' }
    ]
}