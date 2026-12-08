async function apiGet(path) {
    const response = await axios.get(path)
    return response.data;
}
async function apiPost(path, data) {
    const response = await axios.post(path,data);
    return response.data;
}
function getSquares() {
    return apiGet('/data');
}

async function addSquare(index) {
    let response = await apiPost('/data', {index: index});
    return response
}

async function removeSquare(index) {
    const response = await
        axios.delete(`/data/${index}`);
    return response.data;
}  