/* eslint-env jest */
import ProductData from '../js/ProductData.mjs';

test('ProductData constructor sets category and path', () => {
    const pd = new ProductData('tents');
    expect(pd.category).toBe('tents');
    expect(pd.path).toBe('../json/tents.json');
});
