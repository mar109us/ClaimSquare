async function apiGet(path) {
    const response = await axios.get(path)
    return response.data;
}
async function apiPost(path, data) {
    const response = await axios.post(path,data);
    return response.data;
}
function getSquares() {
    return apiGet('data');
}

async function addSquare(index, color) {
    const square = {
        index: index,
        color: color,
    };
    let response = await apiPost('data', square);
    return response
}

async function removeSquare(index) {
    const response = await
        axios.delete(`data/${index}`);
    return response.data;
}

async function changeSquareColor(index, color) {
    const change = {
        color: color,
    };
    const response = await axios.put(`data/${index}`, change);
    return response.data;
}
