const showFormattedDate = (data) => {
    if (data === undefined) {
        return null;
    }
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    return new Date(data).toLocaleDateString('id-ID', options);
};

export { showFormattedDate };
