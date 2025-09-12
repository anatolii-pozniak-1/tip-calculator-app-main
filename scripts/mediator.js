export default class TipsMediator {
    #tipsView;
    #totalView;
    #btnResetView;

    #bill = 0.0;
    #tips = 0.0;
    #persons = 0;

    static BillChangedEvent = 'billChanged';
    static TipsChangedEvent = 'tipsChanged';
    static PersonsChangedEvent = 'personsChanged';
    static ResetEvent = 'reset';

    constructor(tipsView, totalView, btnResetView) {
        this.#tipsView = tipsView;
        this.#totalView = totalView;
        this.#btnResetView = btnResetView;

        this.#btnResetView.disabled = true;
    }

    notify(event, value) {
        switch (event) {
            case TipsMediator.BillChangedEvent:
                this.#bill = Number(value);
                break;
            case TipsMediator.TipsChangedEvent:
                this.#tips = Number(value);
                break;
            case TipsMediator.PersonsChangedEvent:
                this.#persons = Number(value);
                break;
            case TipsMediator.ResetEvent:
                this.#bill = 0;
                this.#tips = 0;
                this.#persons = 1;
                break;
        }

        this.#btnResetView.disabled = this.#bill === 0 && this.#tips === 0 && this.#persons <= 1;

        if (this.#persons === 0) return;

        const tips = this.#tips / 100 * this.#bill;
        const total = this.#bill + tips;

        this.#tipsView.innerHTML = `${(tips / this.#persons).toFixed(2)}`;
        this.#totalView.innerHTML = `${(total / this.#persons).toFixed(2)}`;
    }
}