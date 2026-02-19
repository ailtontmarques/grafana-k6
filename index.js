import GetContacts from "./grafana/scenarios/contacts.js";
import {group , sleep} from 'k6';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";


export function handleSummary(data) {
  return {
    "summary.html": htmlReport(data),
  };
}

export default() =>{

  group('Endpoint Get Contacts - API k6', () => {
    GetContacts();
  });

}