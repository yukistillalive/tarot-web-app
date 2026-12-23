import { observer } from "mobx-react-lite";
import { DetailsView } from "/src/views/detailsView.jsx";
import { useParams } from "react-router-dom";
import { useEffect } from "react";

const Details = observer(
    function Details(props) {
        const { cardId } = useParams();
        const details = props.model.cardDetails;
        const isCurrent = details.cardId === cardId; // ignore state left over from a previously viewed card

        useEffect(requestCardACB, [cardId]);

        function requestCardACB() {
            if (cardId) props.model.requestCardDetails(cardId);
        }

        return (
            <DetailsView
                cardData={isCurrent ? details.data : null}
                loading={!isCurrent || details.loading}
                error={isCurrent ? details.error : null}
                cardId={cardId}
                cardImage={props.model.getCardImage(cardId)}
            />
        );
    }
);

export { Details };
