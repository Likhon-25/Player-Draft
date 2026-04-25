import React, { use } from 'react';
import AvailavelPlayers from '../AvailavelPlayers/AvailavelPlayers';

const Players = ({playersPromise}) => {
    console.log(playersPromise);
    const players = use(playersPromise);
    console.log(players);
    return (
        <div>
            <h2>players:  {players.length}</h2>

            <AvailavelPlayers players={players} />
        </div>
    );
};

export default Players;