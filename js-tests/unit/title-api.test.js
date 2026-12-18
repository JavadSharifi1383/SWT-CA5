const { fetchTitleDetails } = require('../../src/main/resources/static/js/title-api.js');

describe('fetchTitleDetails', () => {

    test('calls the title endpoint once and returns the response body', async () => {
        const mockData = {
            id: 'arrival',
            title: 'Arrival'
        };
        const mockFetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => mockData
        });
        const result = await fetchTitleDetails('arrival', mockFetch);
        expect(mockFetch).toHaveBeenCalledTimes(1);
        expect(mockFetch).toHaveBeenCalledWith(
            '/api/titles/arrival',
            {
                headers: { Accept: 'application/json' }
            }
        );
        expect(result).toEqual(mockData);
    });

    test('URL-encodes the title id before making the request', async () => {
        const titleId = 'movie/123 test';
        const mockFetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => ({})
        });
        await fetchTitleDetails(titleId, mockFetch);
        expect(mockFetch).toHaveBeenCalledWith(
            '/api/titles/movie%2F123%20test',
            {
                headers: { Accept: 'application/json' }
            }
        );
    });

    test('throws a useful error when the title does not exist', async () => {
        const mockFetch = jest.fn().mockResolvedValue({
            ok: false,
            status: 404
        });
        await expect(
            fetchTitleDetails('unknown', mockFetch)
        ).rejects.toThrow('Title not found.');
    });

    test('throws an error when the server returns 500', async () => {
        const mockFetch = jest.fn().mockResolvedValue({
            ok: false,
            status: 500
        });
        await expect(
            fetchTitleDetails('arrival', mockFetch)
        ).rejects.toThrow('Could not load title details.');
    });

    test('rejects an empty title id without making a request', async () => {
        const mockFetch = jest.fn();
        await expect(
            fetchTitleDetails('', mockFetch)
        ).rejects.toThrow('A title id is required.');
        expect(mockFetch).not.toHaveBeenCalled();
    });

    test('rejects a null title id without making a request', async () => {
        const mockFetch = jest.fn();
        await expect(
            fetchTitleDetails(null, mockFetch)
        ).rejects.toThrow('A title id is required.');
        expect(mockFetch).not.toHaveBeenCalled();
    });

    test('rejects a numeric title id without making a request', async () => {
        const mockFetch = jest.fn();
        await expect(
            fetchTitleDetails(123, mockFetch)
        ).rejects.toThrow('A title id is required.');
        expect(mockFetch).not.toHaveBeenCalled();
    });
});
