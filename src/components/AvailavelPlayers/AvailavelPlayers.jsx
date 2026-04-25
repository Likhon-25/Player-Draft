import React from 'react';

const AvailavelPlayers = ({players}) => {
    console.log(players, "players");
    return (
        <div>
            {
                players.map((player) => {
                    return <h2>{player.playerName}</h2>
                })
            }
        </div>
    );
};

export default AvailavelPlayers; 