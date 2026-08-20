function chunkArray(array, size)
{
    const chunks = [];

    for (let i = 0; i < array.length; i = i + size)
    {
        chunks.push(array.slice(i, i + size));
    }
    return chunks;
}

module.exports = chunkArray;