export class APVOverviewService {

    getApvList() {
        return fetch('data/json/apv-list-data.json').then(res => res.json())
                .then(d => d.data);
    }
}
    