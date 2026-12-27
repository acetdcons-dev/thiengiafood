(function (root, factory) {
  const menus = factory();
  if (typeof module === 'object' && module.exports) module.exports = menus;
  else root.PARTY_MENUS = menus;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const checkedAt = '2026-12-26';
  const featured = new Set([4, 14, 24]);
  const raw = [
    [1,1850000, [['Bánh bao chiên',250000],['Súp cua măng tây',350000],['Gà hấp lá chanh',450000],['Xôi gấc',150000],['Lẩu Thái hải sản + Bún',500000],['Bánh flan',150000]]],
    [2,1880000, [['Súp gà nấm',350000],['Gỏi bò ngũ sắc',380000],['Cá diêu hồng hấp Hồng Kông',400000],['Xôi hạt sen',150000],['Lẩu cua đồng thác lác + Bún',500000],['Rau câu dừa ly',100000]]],
    [3,2000000, [['Chả giò hải sản',350000],['Bò né bông thiên lý + Bánh đa',400000],['Cá diêu hồng chưng tương',400000],['Xôi lá dứa',150000],['Lẩu Thái hải sản + Bún',500000],['Trái cây thập cẩm',200000]]],
    [4,2280000, [['Súp cua hải sản',350000],['Gỏi đu đủ tai heo',380000],['Gà nướng',450000],['Tôm hoàng bào',450000],['Lẩu cá thác lác + Bún',500000],['Rau câu bánh flan',150000]]],
    [5,2310000, [['Súp bào ngư hải sản (xắt lát)',400000],['Gỏi tiến vua tôm thịt',380000],['Gà nấu lagu + Bánh mì',480000],['Bò cuộn nấm kim châm + Bánh mì',450000],['Lẩu cua đồng hải sản + Bún',500000],['Rau câu dừa ly',100000]]],
    [6,2330000, [['Khai vị 2 món: Chả giò hải sản + Mandu',350000],['Gỏi bò rau mầm',380000],['Sườn sốt bơ tỏi + Bánh mì',450000],['Cá chẽm hấp Hồng Kông',450000],['Lẩu Thái hải sản + Bún',500000],['Trái cây thập cẩm',200000]]],
    [7,2480000, [['Súp cua măng tây',350000],['Gỏi củ hủ dừa tôm thịt',380000],['Bò cuộn nấm kim châm + Bánh mì',450000],['Mực hấp hành gừng',550000],['Lẩu cá lăng măng chua + Bún',550000],['Chè hạt sen long nhãn',200000]]],
    [8,2700000, [['Khai vị 3 món: Ốc nhồi thịt + Chả hoa bách thảo + Cá trứng nướng',500000],['Gà bó xôi',500000],['Tôm sốt Thái',500000],['Cá diêu hồng sốt cam',400000],['Lẩu bò viên tái gân + Bún',650000],['Bánh flan',150000]]],
    [9,2750000, [['Súp cồi sò điệp',400000],['Bò né bông bí + Bánh đa',400000],['Cá bống mú hấp Hồng Kông',550000],['Mực ống nhồi thịt hấp',550000],['Lẩu bồ câu + Bún',600000],['Chè dưỡng nhan tuyết yến',250000]]],
    [10,2780000, [['Súp cua tóc tiên',380000],['Bò cuộn măng tây + Bánh mì',450000],['Gà bó xôi',500000],['Tôm càng xanh hấp',700000],['Lẩu cá lăng măng chua + Bún',550000],['Chè hạt sen long nhãn',200000]]],
    [11,2850000, [['Chả ghẹ Farci',450000],['Bắp bò nấu tiêu xanh + Bánh mì',500000],['Mực xào sa tế',550000],['Gà hấp cải thìa',450000],['Lẩu cá bớp măng chua + Bún',750000],['Sữa chua nha đam',150000]]],
    [12,2880000, [['Khai vị 3 món: Ốc nhồi thịt + Chả hoa bách thảo + Cá trứng nướng',500000],['Gỏi đu đủ tai heo',380000],['Gà sốt mật ong',450000],['Tôm sú hấp',550000],['Lẩu cá tầm măng chua + Bún',750000],['Chè dưỡng nhan tuyết yến',250000]]],
    [13,2900000, [['Súp bào ngư hải sản (nửa con)',500000],['Heo rừng xào lăn + Bánh mì',450000],['Cá bống mú chưng tương',550000],['Mực sốt chanh dây',650000],['Lẩu gà lá é + Bún',550000],['Tàu hũ Singapore',200000]]],
    [14,3080000, [['Khai vị 3 món: Ốc nhồi thịt + Chả hoa bách thảo + Cá trứng nướng',500000],['Gỏi bò ngũ sắc',380000],['Gà tiềm ớt hiểm + Mì',500000],['Tôm càng xanh hấp',700000],['Lẩu cá tầm măng chua + Bún',750000],['Chè dưỡng nhan tuyết yến',250000]]],
    [15,3250000, [['Súp bào ngư hải sản (nguyên con)',550000],['Gà nướng',450000],['Bắp bò nấu nho Mỹ + Bánh mì',500000],['Tôm càng xanh sốt bơ tỏi',700000],['Lẩu cá hồi phi lê + Bún',850000],['Trái cây thập cẩm',200000]]],
    [16,3430000, [['Khai vị tứ quý: Chả giò + Chạo hải sản + Chả hoa trứng cút + Càng cua bách hoa',700000],['Gỏi khoai môn hải sản',380000],['Dê hấp tía tô',550000],['Tôm càng xanh hấp',700000],['Lẩu cua đồng mực nhồi + Bún',650000],['Nho Mỹ nhập khẩu',450000]]],
    [17,3630000, [['Khai vị 3 món: Ốc nhồi thịt + Chả hoa bách thảo + Cá trứng nướng',500000],['Gỏi miến hải sản',380000],['Dê hấp tía tô',550000],['Cua biển sốt bơ tỏi',1200000],['Lẩu cá tầm măng chua + Bún',750000],['Chè dưỡng nhan tuyết yến',250000]]],
    [18,3700000, [['Khai vị tứ quý: Chả giò + Chạo hải sản + Chả hoa trứng cút + Càng cua bách hoa',700000],['Súp cồi sò điệp',400000],['Heo sữa quay, bánh bao',950000],['Tôm càng xanh hấp',700000],['Lẩu cá bớp măng chua + Bún',750000],['Tàu hũ Singapore',200000]]],
    [19,3850000, [['Khai vị 3 món: Ốc nhồi thịt + Chả hoa bách thảo + Cá trứng nướng',500000],['Súp bào ngư hải sản (xắt lát)',400000],['Dê xào lăn + Bánh mì',650000],['Cua biển sốt trứng muối',1200000],['Lẩu cá hồi phi lê + Bún',850000],['Chè dưỡng nhan tuyết yến',250000]]],
    [20,4100000, [['Khai vị tứ quý: Chả giò + Chạo hải sản + Chả hoa trứng cút + Càng cua bách hoa',700000],['Súp bào ngư hải sản (nửa con)',500000],['Vịt nướng giả chồn',550000],['Cá chình nướng muối ớt',900000],['Lẩu ghẹ + Bún',1200000],['Chè dưỡng nhan tuyết yến',250000]]],
    [21,4350000, [['Khai vị 3 món: Chả mực Hạ Long + Mực chiên xù + Chả giò hải sản mayo',800000],['Súp bào ngư hải sản (xắt lát)',400000],['Heo sữa quay, bánh bao',950000],['Cua biển sốt bơ tỏi',1200000],['Lẩu cá bớp măng chua + Bún',750000],['Chè dưỡng nhan tuyết yến',250000]]],
    [22,4430000, [['Súp bào ngư hải sản (nguyên con)',550000],['Gỏi bò ngũ sắc',380000],['Đùi dê nướng',1000000],['Cua biển sốt bơ tỏi',1200000],['Lẩu ngọc dương + Bún',850000],['Nho Mỹ nhập khẩu',450000]]],
    [23,4600000, [['Khai vị tứ quý: Chả giò + Chạo hải sản + Chả hoa trứng cút + Càng cua bách hoa',700000],['Dê quay',550000],['Heo sữa quay, bánh bao',950000],['Cua biển sốt trứng muối',1200000],['Lẩu cá bớp măng chua + Bún',750000],['Nho Mỹ nhập khẩu',450000]]],
    [24,4680000, [['Súp cua bào ngư đông trùng',650000],['Gỏi tiến vua hải sản',380000],['Heo sữa quay, bánh bao',950000],['Cua lột sốt trứng muối',1200000],['Lẩu bò viên tái gân + Bún',650000],['Cherry nhập khẩu',850000]]],
    [25,5250000, [['Khai vị tứ quý: Chả giò + Chạo hải sản + Chả hoa trứng cút + Càng cua bách hoa',700000],['Súp bào ngư hải sản (nguyên con)',550000],['Dê tiềm thuốc bắc + Mì',650000],['Ghẹ xanh hấp',1200000],['Cá tầm nướng muối ớt',750000],['Lẩu gà lá é + Bún',550000],['Cherry nhập khẩu',850000]]],
    [26,5450000, [['Khai vị tứ quý: Chả giò + Chạo hải sản + Chả hoa trứng cút + Càng cua bách hoa',700000],['Súp bào ngư hải sản (nguyên con)',550000],['Heo sữa quay, bánh bao',950000],['Tôm càng xanh sốt bơ tỏi',700000],['Cá chình nướng muối ớt',900000],['Lẩu cua biển + Bún',1200000],['Dâu tây nhập khẩu',450000]]],
    [27,5600000, [['Khai vị 3 món: Chả mực Hạ Long + Mực chiên xù + Chả giò hải sản mayo',800000],['Súp cua bào ngư đông trùng',650000],['Gà bó xôi',500000],['Cua lột sốt trứng muối',1200000],['Tôm càng xanh hấp',700000],['Lẩu cá chình măng chua + Bún',900000],['Cherry nhập khẩu',850000]]],
    [28,5900000, [['Khai vị 3 món: Chả mực Hạ Long + Mực chiên xù + Chả giò hải sản mayo',800000],['Súp cua bào ngư đông trùng',650000],['Đùi dê nướng',1000000],['Ghẹ xanh hấp',1200000],['Giò heo chiên giòn',550000],['Lẩu cá hồi phi lê + Bún',850000],['Cherry nhập khẩu',850000]]],
    [29,6200000, [['Khai vị tứ quý: Chả giò + Chạo hải sản + Chả hoa trứng cút + Càng cua bách hoa',700000],['Súp cua bào ngư đông trùng',650000],['Heo sữa quay, bánh bao',950000],['Cua biển sốt trứng muối',1200000],['Đùi dê nướng',1000000],['Lẩu cá hồi phi lê + Bún',850000],['Cherry nhập khẩu',850000]]],
    [30,6850000, [['Khai vị 3 món: Chả mực Hạ Long + Mực chiên xù + Chả giò hải sản mayo',800000],['Bồ câu tiềm thuốc bắc + Mì',850000],['Heo sữa quay, bánh bao',950000],['Đùi dê nướng',1000000],['Cua lột sốt trứng muối',1200000],['Lẩu ghẹ + Bún',1200000],['Cherry nhập khẩu',850000]]]
  ];

  const money = value => `${value.toLocaleString('vi-VN')}đ`;
  const tier = value => value < 2000000 ? 'Dưới 2 triệu' : value < 3000000 ? 'Từ 2 đến dưới 3 triệu' : value < 5000000 ? 'Từ 3 đến dưới 5 triệu' : 'Từ 5 triệu trở lên';
  const normalizeDishName = name => name
    .replace(/\bSoup\b/g, 'Súp')
    .replace(/\bNaifood\b/gi, 'Thiên Gia Food')
    .replace(/\b(?:Hong\s*Kong|Hồng Kong)\b/gi, 'Hồng Kông')
    .replace(/\bBánh Flan\b/g, 'Bánh flan')
    .replace(/\bhạ long\b/gi, 'Hạ Long')
    .replace(/\b(Lẩu|sốt) thái\b/g, '$1 Thái')
    .replace(/\bNho mỹ\b/g, 'Nho Mỹ')
    .replace(/\s+:/g, ':')
    .replace(/\s*\+\s*/g, ' + ')
    .replace(/\s{2,}/g, ' ')
    .trim();
  const imageHighlights = [
    'bánh bao chiên, gà hấp lá chanh và lẩu Thái',
    'gỏi bò ngũ sắc, cá diêu hồng hấp và lẩu cua đồng',
    'bò né, cá diêu hồng chưng tương và xôi lá dứa',
    'gà nướng, tôm hoàng bào và lẩu cá thác lác',
    'súp bào ngư, gà nấu lagu và bò cuộn nấm',
    'sườn sốt bơ tỏi, cá chẽm hấp và lẩu Thái',
    'bò cuộn nấm, mực hấp và lẩu cá lăng',
    'gà bó xôi, tôm sốt Thái và cá diêu hồng sốt cam',
    'bò né, cá bống mú hấp và lẩu bồ câu',
    'gà bó xôi, tôm càng xanh và lẩu cá lăng',
    'chả ghẹ, gà hấp cải thìa và lẩu cá bớp',
    'gà sốt mật ong, tôm sú hấp và lẩu cá tầm',
    'cá bống mú chưng tương, heo rừng xào lăn và lẩu gà lá é',
    'gà tiềm ớt hiểm, tôm càng xanh và lẩu cá tầm',
    'gà nướng, tôm càng xanh sốt bơ tỏi và lẩu cá hồi',
    'dê hấp tía tô, tôm càng xanh và lẩu cua đồng',
    'dê hấp tía tô, cua biển sốt bơ tỏi và lẩu cá tầm',
    'heo sữa quay, tôm càng xanh và lẩu cá bớp',
    'dê xào lăn, cua sốt trứng muối và lẩu cá hồi',
    'vịt nướng giả chồn, cá chình nướng và lẩu ghẹ',
    'heo sữa quay, cua biển sốt bơ tỏi và lẩu cá bớp',
    'đùi dê nướng, cua biển và lẩu ngọc dương',
    'dê quay, heo sữa quay và cua sốt trứng muối',
    'heo sữa quay, cua lột sốt trứng muối và cherry',
    'ghẹ xanh hấp, cá tầm nướng và dê tiềm thuốc bắc',
    'heo sữa quay, tôm càng xanh và cá chình nướng',
    'gà bó xôi, cua lột và tôm càng xanh',
    'đùi dê nướng, ghẹ xanh và giò heo chiên giòn',
    'heo sữa quay, đùi dê nướng và cua sốt trứng muối',
    'bồ câu tiềm, heo sữa quay và đùi dê nướng'
  ];
  return raw.map(([number, totalPriceNumeric, dishes]) => {
    const pad = String(number).padStart(2, '0');
    return Object.freeze({
      id: `menu-${pad}`,
      number,
      name: `Thực đơn ${pad}`,
      slug: `thuc-don-${pad}`,
      totalPrice: money(totalPriceNumeric),
      totalPriceNumeric,
      dishes: dishes.map(([dishName, dishPriceNumeric]) => {
        return Object.freeze({ dishName: normalizeDishName(dishName), dishPrice: money(dishPriceNumeric), dishPriceNumeric: dishPriceNumeric });
      }),
      category: 'Thực đơn đãi tiệc',
      priceTier: tier(totalPriceNumeric),
      featured: featured.has(number),
      image: `assets/images/menus/menu-${pad}.webp?v=${number === 5 ? '20261227-v7' : '2027b'}`,
      imageAlt: `Hình ảnh món ăn trong thực đơn ${pad}: ${imageHighlights[number - 1]}`,
      sourceCheckedAt: checkedAt,
      status: 'normalized'
    });
  });
});
