function handleFetch() {
    const playerName = document.getElementById('player-name').value.trim();
    if (!playerName) return;

    get_player_uuid(playerName).then(data => {
        const playerInfo = document.getElementById('player-info');
        const errorOutput = document.getElementById('error-output');
        const skinRender = document.getElementById('skin-render');
        if (data === null) {
            errorOutput.textContent = `Player "${playerName}" does not exist.`;
            playerInfo.hidden = true;
            skinRender.hidden = true;
        } else {
            errorOutput.textContent = '';
            document.getElementById('name-output').textContent = data.name;
            document.getElementById('uuid-output').textContent = data.uuid;
            const cachedDate = new Date(data.cachedAt);
            const date = cachedDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
            const time = cachedDate.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true });
            document.getElementById('cached-output').textContent = `${date} at ${time}`;
            playerInfo.hidden = false;
            skinRender.src = `https://mc-api.io/render/FULL/${data.uuid}`;
            skinRender.alt = `${data.name} skin`;
            skinRender.hidden = false;
        }
    });
}

function get_player_uuid(playerName) {
    let url = 'https://mc-api.io/profile/' + playerName + "/java";
    console.log(url);

    const getPlayerProfile = async () => {
        const response = await fetch(url);
        if (response.status === 404) {
            return null;
        }
        const data = await response.json();
        console.log(`UUID: ${data.uuid}`);
        return data;
    };

    return getPlayerProfile();
}
