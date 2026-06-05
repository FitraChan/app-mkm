const convertToJson = (jsonData) => {
    if (jsonData === undefined) {
        return null;
    }
    const dataStsKirim = JSON.parse(jsonData);

    const { data, message, status } = dataStsKirim;
    return message;
}


export { convertToJson }