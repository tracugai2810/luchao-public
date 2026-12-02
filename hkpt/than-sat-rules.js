// ============================================================
// Huyền Không Phi Tinh - Thần Sát Sơn Hướng (Tam Sát, Ngũ Hoàng, Thái Tuế, Tuế Phá)
// ============================================================

(function () {
  'use strict';

  const BRANCH_INDEX = {
    'Tý': 0,
    'Sửu': 1,
    'Dần': 2,
    'Mão': 3,
    'Thìn': 4,
    'Tỵ': 5,
    'Ngọ': 6,
    'Mùi': 7,
    'Thân': 8,
    'Dậu': 9,
    'Tuất': 10,
    'Hợi': 11
  };

  // Tam Sát by mountain direction group (standard 20-mountain Tam Sát, 4 Tứ Duy are null)
  const TAM_SAT_BRANCHES_BY_MOUNTAIN = {
    // Đông (Tỵ - Dậu - Sửu sát Đông)
    'Dần': [1, 5, 9],
    'Giáp': [1, 5, 9],
    'Mão': [1, 5, 9],
    'Ất': [1, 5, 9],
    'Thìn': [1, 5, 9],

    // Nam (Thân - Tý - Thìn sát Nam)
    'Tỵ': [0, 4, 8],
    'Bính': [0, 4, 8],
    'Ngọ': [0, 4, 8],
    'Đinh': [0, 4, 8],
    'Mùi': [0, 4, 8],

    // Tây (Hợi - Mão - Mùi sát Tây)
    'Thân': [3, 7, 11],
    'Canh': [3, 7, 11],
    'Dậu': [3, 7, 11],
    'Tân': [3, 7, 11],
    'Tuất': [3, 7, 11],

    // Bắc (Dần - Ngọ - Tuất sát Bắc)
    'Hợi': [2, 6, 10],
    'Nhâm': [2, 6, 10],
    'Tý': [2, 6, 10],
    'Quý': [2, 6, 10],
    'Sửu': [2, 6, 10],

    // Tứ Duy (không trực phạm Tam Sát)
    'Càn': null,
    'Khôn': null,
    'Cấn': null,
    'Tốn': null
  };

  const FORWARD_PATH = [5, 6, 7, 8, 9, 1, 2, 3, 4];

  function getYearBranchIndex(year) {
    return ((year - 4) % 12 + 12) % 12;
  }

  function getAnnualCenterStar(year) {
    let rem = (year - 1982) % 9;
    if (rem < 0) rem += 9;
    let star = 9 - rem;
    if (star === 0) star = 9;
    return star;
  }

  function isNguHoangInPalace(year, palace) {
    const idx = FORWARD_PATH.indexOf(Number(palace));
    if (idx === -1) return false;
    const star = ((getAnnualCenterStar(year) + idx - 1) % 9) + 1;
    return star === 5;
  }

  function getYearRange(surveyYear) {
    const y = Number(surveyYear);
    if (!y || (y >= 2004 && y <= 2043)) {
      return {
        startYear: 2004,
        endYear: 2043,
        label: '2004 – 2043 (Vận 8–9)'
      };
    }
    const startYear = 1864 + Math.floor((y - 1864) / 20) * 20;
    const endYear = startYear + 39;
    return {
      startYear,
      endYear,
      label: `${startYear} – ${endYear}`
    };
  }

  function calculateForMountain(mountain, startYear, endYear) {
    const name = mountain.name;
    const palace = mountain.palace;
    const tamSatBranches = TAM_SAT_BRANCHES_BY_MOUNTAIN[name] || null;
    const branchIdx = Object.prototype.hasOwnProperty.call(BRANCH_INDEX, name)
      ? BRANCH_INDEX[name]
      : null;

    const tamSat = [];
    const nguHoang = [];
    const thaiTue = [];
    const tuePha = [];
    const yearCounts = {};

    const recordHit = (year) => {
      yearCounts[year] = (yearCounts[year] || 0) + 1;
    };

    for (let y = startYear; y <= endYear; y++) {
      const bIdx = getYearBranchIndex(y);

      if (tamSatBranches && tamSatBranches.includes(bIdx)) {
        tamSat.push(y);
        recordHit(y);
      }

      if (isNguHoangInPalace(y, palace)) {
        nguHoang.push(y);
        recordHit(y);
      }

      if (branchIdx !== null) {
        if (bIdx === branchIdx) {
          thaiTue.push(y);
          recordHit(y);
        }
        if (bIdx === (branchIdx + 6) % 12) {
          tuePha.push(y);
          recordHit(y);
        }
      }
    }

    const multiSatYears = Object.keys(yearCounts)
      .map(Number)
      .filter(y => yearCounts[y] >= 2)
      .sort((a, b) => a - b);

    return {
      mountainName: name,
      palace,
      tamSat,
      nguHoang,
      thaiTue,
      tuePha,
      multiSatYears
    };
  }

  function analyzeThanSat(result, surveyYear) {
    if (!result || !result.sittingMountain || !result.facingMountain) {
      return null;
    }

    const range = getYearRange(surveyYear);
    return {
      range,
      surveyYear: Number(surveyYear) || null,
      rows: [
        {
          role: 'TOA',
          roleLabel: 'Tọa',
          ...calculateForMountain(result.sittingMountain, range.startYear, range.endYear)
        },
        {
          role: 'HUONG',
          roleLabel: 'Hướng',
          ...calculateForMountain(result.facingMountain, range.startYear, range.endYear)
        }
      ]
    };
  }

  window.HKPTThanSat = {
    BRANCH_INDEX,
    TAM_SAT_BRANCHES_BY_MOUNTAIN,
    getYearBranchIndex,
    getAnnualCenterStar,
    isNguHoangInPalace,
    getYearRange,
    calculateForMountain,
    analyzeThanSat
  };
})();
