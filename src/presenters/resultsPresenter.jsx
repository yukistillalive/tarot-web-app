import { observer } from "mobx-react-lite";
import { ResultsView } from "../views/resultsView.jsx";
import { SuspenseView } from "../views/suspenseView.jsx";
import { useNavigate, useParams } from "react-router-dom";
import { getCardId } from "/src/data/cardMap.js";

const Results = observer(
    function Results(props) {
        const navigate = useNavigate();
        const { recordId } = useParams();
        const model = props.model;

        function onCardClickedACB(card) {
            const cardId = getCardId(card.name);
            if (!cardId) return;
            navigate(`/details/${cardId}`);
        }

        // Reading started in this session: follow the request state in the model
        if (recordId && String(model.currentReadingId) === recordId) {
            const reading = model.divinePromise;
            if (reading.error) return <SuspenseView promise={reading.promise} error={reading.error} />;
            if (!reading.data) return <SuspenseView promise={reading.promise} error={null} />;
            return (
                <ResultsView
                    cards={model.cards}
                    positions={model.positions}
                    interpretation={model.interpretation}
                    error={null}
                    onCardClicked={onCardClickedACB}
                />
            );
        }

        // Restore a past reading by URL id
        if (recordId) {
            const record = model.historyRecords.find(
                function findRecordACB(r) { return String(r.id) === recordId; }
            );
            if (record) {
                return (
                    <ResultsView
                        cards={record.cards}
                        positions={record.positions}
                        interpretation={record.interpretation}
                        error={null}
                        onCardClicked={onCardClickedACB}
                    />
                );
            }
            // historyRecords not yet loaded from Firestore
            if (model.historyRecords.length === 0) {
                return <SuspenseView promise={{}} error={null} />;
            }
        }

        return <SuspenseView promise={null} error={null} />;
    }
);

export { Results };
