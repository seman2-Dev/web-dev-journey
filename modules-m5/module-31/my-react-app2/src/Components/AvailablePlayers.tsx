import React from "react";
import type { Iplayers } from "../Types/playerTypes";

interface AvailablePlayersProps {
    players: Iplayers[];
}

export const AvailablePlayers = ({ players }: AvailablePlayersProps) => {
    console.log(players, "Available Players");
    return <div>
        {
            players.map((player) => {
                return <div>
                    {player.playerName}
                </div>
            })
        }
    </div>;
};

export default AvailablePlayers;