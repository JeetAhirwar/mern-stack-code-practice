function frequencyCounter(array)
{
    const frequencies = {};

    for (const value of array)
    {
        frequencies[value] = (frequencies[value] || 0) + 1;
    }

    return frequencies;
}

module.exports = frequencyCounter;
