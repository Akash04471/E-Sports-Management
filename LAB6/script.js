class Team {
    constructor(name) {
        this.name = name;
    }
}

class Player {
    constructor(name) {
        this.name = name;
    }
}

class Match {
    constructor(details) {
        this.details = details;
    }
}

class EsportsManager {
    constructor() {
        this.teams = [];
        this.players = [];
        this.matches = [];
    }

    addTeam(name) {
        const team = new Team(name);
        this.teams.push(team);
        this.renderTeams();
    }

    addPlayer(name) {
        const player = new Player(name);
        this.players.push(player);
        this.renderPlayers();
    }

    scheduleMatch(details) {
        const match = new Match(details);
        this.matches.push(match);
        this.renderMatches();
    }

    renderTeams() {
        const teamList = document.getElementById('team-list');
        teamList.innerHTML = '';

        this.teams.forEach(team => {
            const teamItem = document.createElement('li');
            teamItem.textContent = team.name;
            teamList.appendChild(teamItem);
        });
    }

    renderPlayers() {
        const playerList = document.getElementById('player-list');
        playerList.innerHTML = '';

        this.players.forEach(player => {
            const playerItem = document.createElement('li');
            playerItem.textContent = player.name;
            playerList.appendChild(playerItem);
        });
    }

    renderMatches() {
        const matchList = document.getElementById('match-list');
        matchList.innerHTML = '';

        this.matches.forEach(match => {
            const matchItem = document.createElement('li');
            matchItem.textContent = match.details;
            matchList.appendChild(matchItem);
        });
    }
}

// Initialize Esports Manager
const esportsManager = new EsportsManager();

// Event handlers
document.getElementById('add-team-btn').addEventListener('click', () => {
    const teamInput = document.getElementById('team-input');
    const teamName = teamInput.value.trim();

    if (teamName) {
        esportsManager.addTeam(teamName);
        teamInput.value = '';
    }
});

document.getElementById('add-player-btn').addEventListener('click', () => {
    const playerInput = document.getElementById('player-input');
    const playerName = playerInput.value.trim();

    if (playerName) {
        esportsManager.addPlayer(playerName);
        playerInput.value = '';
    }
});

document.getElementById('schedule-match-btn').addEventListener('click', () => {
    const matchInput = document.getElementById('match-input');
    const matchDetails = matchInput.value.trim();

    if (matchDetails) {
        esportsManager.scheduleMatch(matchDetails);
        matchInput.value = '';
    }
});
