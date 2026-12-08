/**
 * Built-in SDF molecule library (V2000 format)
 * Common Vietnamese chemistry molecules with pre-verified 3D coordinates
 * These load instantly without any API calls
 */

const MOLECULE_DB = {
    "ethyl acetate": {
        name: "Ethyl acetate (Ester)",
        formula: "CH3COOC2H5",
        englishName: "Ethyl acetate",
        description: "Ethyl acetate là một ester điển hình, chất lỏng không màu có mùi thơm dịu của trái cây (thường giống mùi táo/lê dứa non). Dùng làm dung môi lấy hương liệu và tẩy sơn móng tay.",
        molarMass: "88.11 g/mol",
        state: "Lỏng",
        properties: [
            { label: "Công thức", value: "CH₃COOCH₂CH₃" },
            { label: "Nhóm chức", value: "Ester (-COO-)" },
            { label: "Mùi vị", value: "Thơm mùi trái cây" }
        ],
        sdf: `
  Molecule
  ChemDraw

 14 13  0  0  0  0  0  0  0  0999 V2000
    -1.4286   -0.4125    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    -0.7143    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    -0.7143    0.8250    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
     0.0000   -0.4125    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
     0.7143    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
     1.4286   -0.4125    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    -2.0000    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    -1.4286   -1.0000    0.5000 H   0  0  0  0  0  0  0  0  0  0  0  0
    -1.4286   -1.0000   -0.5000 H   0  0  0  0  0  0  0  0  0  0  0  0
     0.7143    0.8250    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
     0.7143   -0.8250    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
     2.0000    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
     1.4286   -1.0000    0.5000 H   0  0  0  0  0  0  0  0  0  0  0  0
     1.4286   -1.0000   -0.5000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  2  3  2  0  0  0  0
  2  4  1  0  0  0  0
  4  5  1  0  0  0  0
  5  6  1  0  0  0  0
  1  7  1  0  0  0  0
  1  8  1  0  0  0  0
  1  9  1  0  0  0  0
  5 10  1  0  0  0  0
  5 11  1  0  0  0  0
  6 12  1  0  0  0  0
  6 13  1  0  0  0  0
  6 14  1  0  0  0  0
M  END
$$`
    },

    "ethylene": {
        name: "Ethylene (Ethene)",
        formula: "C2H4",
        englishName: "Ethylene",
        description: "Ethylene là một alkene đơn giản nhất (chứa liên kết đôi C=C). Nó là hormone thực vật kích thích trái cây chín nhanh. Dùng để tổng hợp nhựa PE (Polyethylene).",
        molarMass: "28.05 g/mol",
        state: "Khí",
        properties: [
            { label: "Công thức", value: "CH₂=CH₂" },
            { label: "Liên kết đôi", value: "Có 1 nối đôi C=C (1 sigma, 1 pi)" }
        ],
        sdf: `
  Molecule
  ChemDraw

  6  5  0  0  0  0  0  0  0  0999 V2000
    -0.6650   0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
     0.6650   0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    -1.2000   0.9250    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    -1.2000  -0.9250    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
     1.2000   0.9250    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
     1.2000  -0.9250    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0  0  0  0
  1  3  1  0  0  0  0
  1  4  1  0  0  0  0
  2  5  1  0  0  0  0
  2  6  1  0  0  0  0
M  END
$$`
    },

    "acetylene": {
        name: "Acetylene (Ethyne)",
        formula: "C2H2",
        englishName: "Acetylene",
        description: "Acetylene là alkyne đơn giản nhất, chứa 1 liên kết ba C≡C. Dùng làm khí hàn cắt kim loại vì nhiệt độ ngọn lửa rất cao.",
        molarMass: "26.04 g/mol",
        state: "Khí",
        properties: [
            { label: "Công thức", value: "CH≡CH" },
            { label: "Ứng dụng", value: "Hàn cắt kim loại, tổng hợp PVC" }
        ],
        sdf: `
  Molecule
  ChemDraw

  4  3  0  0  0  0  0  0  0  0999 V2000
    -0.6000   0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
     0.6000   0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    -1.6000   0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
     1.6000   0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  3  0  0  0  0
  1  3  1  0  0  0  0
  2  4  1  0  0  0  0
M  END
$$`
    },

    "phenol": {
        name: "Phenol",
        formula: "C6H5OH",
        englishName: "Phenol",
        description: "Phenol là hợp chất có nhóm OH gắn trực tiếp với vòng benzene. Thể hiện tính Acid yếu, làm phẩm nhuộm và chất diệt khuẩn.",
        molarMass: "94.11 g/mol",
        state: "Rắn",
        sdf: `
  Molecule
  ChemDraw

  13 13  0  0  0  0  0  0  0  0999 V2000
     0.0000   1.4000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    -1.2124   0.7000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    -1.2124  -0.7000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
     0.0000  -1.4000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
     1.2124  -0.7000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
     1.2124   0.7000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
     0.0000   2.6000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    -2.1600   1.2500    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    -2.1600  -1.2500    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
     0.0000  -2.5000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
     2.1600  -1.2500    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
     2.1600   1.2500    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    -0.8000   3.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  2  3  2  0  0  0  0
  3  4  1  0  0  0  0
  4  5  2  0  0  0  0
  5  6  1  0  0  0  0
  6  1  2  0  0  0  0
  1  7  1  0  0  0  0
  2  8  1  0  0  0  0
  3  9  1  0  0  0  0
  4 10  1  0  0  0  0
  5 11  1  0  0  0  0
  6 12  1  0  0  0  0
  7 13  1  0  0  0  0
M  END
$$`
    },

    "methanal": {
        name: "Methanal (Formaldehyde)",
        formula: "HCHO",
        englishName: "Formaldehyde",
        description: "Methanal là aldehyde đơn giản nhất. Dung dịch 37-40% trong nước được gọi là formalin (formol), dùng ngâm tiêu bản.",
        molarMass: "30.03 g/mol",
        state: "Khí",
        sdf: `
  Molecule
  ChemDraw

  4  3  0  0  0  0  0  0  0  0999 V2000
     0.0000   0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
     0.0000   1.2000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    -0.8660  -0.5000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
     0.8660  -0.5000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0  0  0  0
  1  3  1  0  0  0  0
  1  4  1  0  0  0  0
M  END
$$`
    },

    // === Simple Molecules ===
    "water": {
        name: "Nước",
        formula: "H2O",
        englishName: "Water",
        description: "Nước là hợp chất phổ biến nhất trên Trái Đất, có vai trò thiết yếu trong mọi quá trình sinh học và hóa học. Nó là dung môi phân cực mạnh, hòa tan được nhiều loại chất.",
        molarMass: "18.015 g/mol",
        state: "Lỏng",
        properties: [
            { label: "Công thức hóa học", value: "H₂O" },
            { label: "Khối lượng mol", value: "18.015 g/mol" },
            { label: "Trạng thái (25°C)", value: "Lỏng" },
            { label: "Điểm nóng chảy", value: "0°C" },
            { label: "Điểm sôi", value: "100°C" },
            { label: "Khối lượng riêng", value: "1.0 g/cm³ (4°C)" },
            { label: "pH", value: "7.0 (trung tính)" },
            { label: "Màu sắc", value: "Không màu" },
            { label: "Ứng dụng", value: "Dung môi, sinh học, công nghiệp" }
        ],
        sdf: `
  Molecule
  ChemDraw

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.7572    0.5859 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.7572    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7572    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  1  3  1  0  0  0  0
M  END
$$$$`
    },

    "carbon dioxide": {
        name: "Khí Carbon dioxide",
        formula: "CO2",
        englishName: "Carbon dioxide",
        description: "CO₂ là khí không màu, không mùi, là sản phẩm của quá trình hô hấp và đốt cháy nhiên liệu.",
        molarMass: "44.01 g/mol",
        state: "Khí",
        sdf: `
  Molecule
  ChemDraw

  3  2  0  0  0  0  0  0  0  0999 V2000
   -1.1600    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.1600    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  2  1  2  0  0  0  0
  2  3  2  0  0  0  0
M  END
$$$$`
    },

    "ammonia": {
        name: "Ammonia",
        formula: "NH3",
        englishName: "Ammonia",
        description: "NH₃ là khí không màu, mùi khai, tan nhiều trong nước. Dùng sản xuất phân bón, thuốc nhuộm.",
        molarMass: "17.031 g/mol",
        state: "Khí",
        sdf: `
  Molecule
  ChemDraw

  4  3  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.4000 N   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.9400   -0.1400 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.8141   -0.4700   -0.1400 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8141   -0.4700   -0.1400 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  1  3  1  0  0  0  0
  1  4  1  0  0  0  0
M  END
$$$$`
    },

    "carbon": {
        name: "Carbon (Cacbon)",
        formula: "C",
        englishName: "Carbon",
        description: "Carbon là một nguyên tố phi kim phổ biến, là nền tảng của mọi sự sống trên Trái Đất. Nó tồn tại ở nhiều dạng thù hình khác nhau như kim cương, than chì và fullerene.",
        molarMass: "12.011 g/mol",
        state: "Rắn",
        properties: [
            { label: "Nguyên tố", value: "Carbon" },
            { label: "Dạng thù hình", value: "Kim cương, Than chì, Than hoạt tính" },
            { label: "Vai trò", value: "Thành phần cơ bản của hợp chất hữu cơ" }
        ],
        sdf: `
  Molecule
  ChemDraw

  1  0  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
M  END
$$`
    },

    "methane": {
        name: "Methane (Metan)",
        formula: "CH4",
        englishName: "Methane",
        description: "Methane là alkane đơn giản nhất, là thành phần chính của khí thiên nhiên và khí sinh học (biogas). Nó là một hydrocacbon không màu, không mùi, nhẹ hơn không khí và là một khí nhà kính mạnh.",
        molarMass: "16.043 g/mol",
        state: "Khí",
        properties: [
            { label: "Công thức hóa học", value: "CH₄" },
            { label: "Cấu trúc", value: "Tứ diện đều (Tetrahedral)" },
            { label: "Trạng thái", value: "Khí" },
            { label: "Tính chất", value: "Dễ cháy, không màu, không mùi" },
            { label: "Ứng dụng", value: "Nhiên liệu khí, nguyên liệu tổng hợp H2, methanol" }
        ],
        sdf: `
  Molecule
  ChemDraw

  5  4  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6276    0.6276    0.6276 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6276   -0.6276    0.6276 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6276    0.6276   -0.6276 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.6276   -0.6276   -0.6276 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  1  3  1  0  0  0  0
  1  4  1  0  0  0  0
  1  5  1  0  0  0  0
M  END
$$$$`
    },

    "ethanol": {
        name: "Ethanol (Alcohol etylic)",
        formula: "C2H5OH",
        englishName: "Ethanol",
        description: "Ethanol là alcohol đơn giản nhất, dùng làm dung môi, cồn y tế và đồ uống có cồn.",
        molarMass: "46.068 g/mol",
        state: "Lỏng",
        sdf: `
  Molecule
  ChemDraw

  9  8  0  0  0  0  0  0  0  0999 V2000
   -1.2124   -0.3837    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.3934    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.1371   -0.3084    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1200    0.2233    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2517   -1.0143    0.8900 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2517   -1.0143   -0.8900 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0393    1.0240    0.8900 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0393    1.0240   -0.8900 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.0000    0.1000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  2  3  1  0  0  0  0
  1  4  1  0  0  0  0
  1  5  1  0  0  0  0
  1  6  1  0  0  0  0
  2  7  1  0  0  0  0
  2  8  1  0  0  0  0
  3  9  1  0  0  0  0
M  END
$$$$`
    },

    "glucose": {
        name: "Glucose",
        formula: "C6H12O6",
        englishName: "Glucose",
        description: "Glucose là đường đơn quan trọng nhất, là nguồn năng lượng chính cho tế bào sống.",
        molarMass: "180.156 g/mol",
        state: "Rắn",
        sdf: `
  Molecule
  ChemDraw

 24 23  0  0  0  0  0  0  0  0999 V2000
   -2.0000    0.6000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6400    0.6000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0400   -0.5600    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.4000   -0.5600    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.0800    0.6000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    3.4400    0.6000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.6800   -0.4800    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0000    1.6800    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6400   -1.6400    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.0000   -1.6400    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.5200    1.6800    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    4.1200   -0.4800    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -2.6000    1.4400    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1200    0.1200    0.8000 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.1200   -0.1200   -0.8000 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.8800   -0.1200    0.8000 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.8800   -0.1200   -0.8000 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.5200    1.0000    0.8000 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.8400    1.4400    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    4.1200    0.4800    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.5000   -0.4800    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.8000    1.6800    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4000   -1.6400    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.8000   -1.6400    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  2  3  1  0  0  0  0
  3  4  1  0  0  0  0
  4  5  1  0  0  0  0
  5  6  1  0  0  0  0
  1  7  1  0  0  0  0
  2  8  1  0  0  0  0
  3  9  1  0  0  0  0
  4 10  1  0  0  0  0
  5 11  1  0  0  0  0
  6 12  1  0  0  0  0
  1 13  1  0  0  0  0
  3 14  1  0  0  0  0
  3 15  1  0  0  0  0
  4 16  1  0  0  0  0
  4 17  1  0  0  0  0
  5 18  1  0  0  0  0
  6 19  1  0  0  0  0
  6 20  1  0  0  0  0
  7 21  1  0  0  0  0
  8 22  1  0  0  0  0
  9 23  1  0  0  0  0
 10 24  1  0  0  0  0
M  END
$$$$`
    },

    "sodium chloride": {
        name: "Muối ăn (NaCl)",
        formula: "NaCl",
        englishName: "Sodium chloride",
        description: "Muối ăn là hợp chất ion gồm Na⁺ và Cl⁻, cần thiết cho cơ thể sống và dùng trong bảo quản thực phẩm.",
        molarMass: "58.44 g/mol",
        state: "Rắn",
        sdf: `
  Molecule
  ChemDraw

  2  1  0  0  0  0  0  0  0  0999 V2000
   -0.7500    0.0000    0.0000 Na  0  3  0  0  0  0  0  0  0  0  0  0
    0.7500    0.0000    0.0000 Cl  0  5  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
M  END
$$$$`
    },

    "hydrochloric acid": {
        name: "Acid Hydrochloric",
        formula: "HCl",
        englishName: "Hydrochloric acid",
        description: "HCl là acid mạnh, dung dịch trong nước gọi là acid hydrochloric. Dùng trong công nghiệp và phòng thí nghiệm như một chất tẩy rửa và xử lý kim loại.",
        molarMass: "36.461 g/mol",
        state: "Khí",
        properties: [
            { label: "Công thức hóa học", value: "HCl" },
            { label: "Khối lượng mol", value: "36.461 g/mol" },
            { label: "Trạng thái", value: "Khí / Dung dịch" },
            { label: "Điểm sôi", value: "-85.05°C (khí)" },
            { label: "Khối lượng riêng", value: "1.19 g/mL (dd 37%)" },
            { label: "Tính acid", value: "Acid mạnh" },
            { label: "Màu sắc", value: "Không màu" },
            { label: "Mùi", value: "Cay hắc, kích ứng" },
            { label: "Ứng dụng", value: "Tẩy gỉ sét, công nghiệp thực phẩm, tổng hợp PVC" },
            { label: "Cảnh báo", value: "Ăn mòn, độc hại" }
        ],
        sdf: `
  Molecule
  ChemDraw

  2  1  0  0  0  0  0  0  0  0999 V2000
   -0.6300    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.6300    0.0000    0.0000 Cl  0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
M  END
$$$$`
    },

    "sulfuric acid": {
        name: "Acid sulfuric",
        formula: "H2SO4",
        englishName: "Sulfuric acid",
        description: "H₂SO₄ là acid vô cơ mạnh, được gọi là 'vua của acid'. Là một trong những hóa chất sản xuất nhiều nhất thế giới với ứng dụng trong phân bón, pin, hóa chất.",
        molarMass: "98.079 g/mol",
        state: "Lỏng",
        properties: [
            { label: "Công thức hóa học", value: "H₂SO₄" },
            { label: "Khối lượng mol", value: "98.079 g/mol" },
            { label: "Trạng thái (25°C)", value: "Lỏng" },
            { label: "Điểm sôi", value: "337°C" },
            { label: "Điểm nóng chảy", value: "10°C" },
            { label: "Khối lượng riêng", value: "1.84 g/cm³" },
            { label: "Tính acid", value: "Acid mạnh (2 nấc)" },
            { label: "Màu sắc", value: "Không màu" },
            { label: "Ứng dụng", value: "Phân bón, pin acid, hóa chất công nghiệp" },
            { label: "Cảnh báo", value: "Cực kỳ ăn mòn, tỏa nhiệt khi pha loãng" }
        ],
        sdf: `
  Molecule
  ChemDraw

  7  6  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 S   0  0  0  0  0  0  0  0  0  0  0  0
    1.0000    1.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0000    1.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.0000   -1.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0000   -1.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.0000    1.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.0000   -1.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0  0  0  0
  1  3  2  0  0  0  0
  1  4  1  0  0  0  0
  1  5  1  0  0  0  0
  4  6  1  0  0  0  0
  5  7  1  0  0  0  0
M  END
$$$$`
    },

    "oxygen": {
        name: "Oxygen",
        formula: "O2",
        englishName: "Oxygen",
        description: "Oxygen là nguyên tố phi kim, chiếm 21% khí quyển. Cần thiết cho sự sống và quá trình đốt cháy.",
        molarMass: "32.00 g/mol",
        state: "Khí",
        sdf: `
  Molecule
  ChemDraw

  2  1  0  0  0  0  0  0  0  0999 V2000
   -0.6000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.6000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0  0  0  0
M  END
$$$$`
    },

    "nitrogen": {
        name: "Khí Nitrogen",
        formula: "N2",
        englishName: "Nitrogen",
        description: "Nitrogen chiếm 78% khí quyển, là khí không màu, không mùi, tương đối trơ. Quan trọng trong công nghiệp.",
        molarMass: "28.014 g/mol",
        state: "Khí",
        sdf: `
  Molecule
  ChemDraw

  2  1  0  0  0  0  0  0  0  0999 V2000
   -0.5500    0.0000    0.0000 N   0  0  0  0  0  0  0  0  0  0  0  0
    0.5500    0.0000    0.0000 N   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  3  0  0  0  0
M  END
$$$$`
    },

    "hydrogen": {
        name: "Khí Hydrogen",
        formula: "H2",
        englishName: "Hydrogen",
        description: "Hydrogen là nguyên tố nhẹ nhất, là khí không màu, không mùi. Dùng làm nhiên liệu và trong công nghiệp hóa chất.",
        molarMass: "2.016 g/mol",
        state: "Khí",
        sdf: `
  Molecule
  ChemDraw

  2  1  0  0  0  0  0  0  0  0999 V2000
   -0.3700    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.3700    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
M  END
$$$$`
    },

    "sodium hydroxide": {
        name: "Sodium hydroxide (Xút ăn da)",
        formula: "NaOH",
        englishName: "Sodium hydroxide",
        description: "NaOH là bazơ mạnh, còn gọi là xút ăn da hoặc kiềm. Dùng trong công nghiệp giấy, xà phòng, xử lý nước thải và sản xuất hóa chất.",
        molarMass: "39.997 g/mol",
        state: "Rắn",
        properties: [
            { label: "Công thức hóa học", value: "NaOH" },
            { label: "Khối lượng mol", value: "39.997 g/mol" },
            { label: "Trạng thái (25°C)", value: "Rắn" },
            { label: "Điểm nóng chảy", value: "318°C" },
            { label: "Điểm sôi", value: "1388°C" },
            { label: "Khối lượng riêng", value: "2.13 g/cm³" },
            { label: "Màu sắc", value: "Trắng" },
            { label: "Độ tan trong nước", value: "111 g/100 mL (25°C)" },
            { label: "Ứng dụng", value: "Sản xuất xà phòng, giấy, xử lý nước" },
            { label: "Cảnh báo", value: "Ăn mòn mạnh, phát nhiệt khi hòa tan" }
        ],
        sdf: `
  Molecule
  ChemDraw

  3  2  0  0  0  0  0  0  0  0999 V2000
   -0.8000    0.0000    0.0000 Na  0  0  0  0  0  0  0  0  0  0  0  0
    0.8000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.8000    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  2  3  1  0  0  0  0
M  END
$$$$`
    },

    "caffeine": {
        name: "Caffeine",
        formula: "C8H10N4O2",
        englishName: "Caffeine",
        description: "Caffeine là chất kích thích thần kinh trung ương phổ biến nhất thế giới, tìm thấy trong cà phê, trà, cacao và nhiều đồ uống năng lượng. Nó ức chế adenosine, giúp tăng sự tỉnh táo.",
        molarMass: "194.19 g/mol",
        state: "Rắn",
        properties: [
            { label: "Công thức hóa học", value: "C₈H₁₀N₄O₂" },
            { label: "Khối lượng mol", value: "194.19 g/mol" },
            { label: "Trạng thái (25°C)", value: "Rắn (tinh thể)" },
            { label: "Điểm nóng chảy", value: "235-238°C" },
            { label: "Điểm sôi", value: "178°C (thăng hoa)" },
            { label: "Màu sắc", value: "Trắng" },
            { label: "Mùi", value: "Không mùi" },
            { label: "Vị", value: "Đắng" },
            { label: "Ứng dụng", value: "Đồ uống có cồn, thuốc, thực phẩm" },
            { label: "Hàm lượng trong cà phê", value: "~80-100mg/tách" }
        ],
        sdf: `
  Molecule
  ChemDraw

 24 25  0  0  0  0  0  0  0  0999 V2000
    3.7160   -0.7600    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.3150   -0.2980    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    3.4270    0.4680    0.0000 N   0  0  0  0  0  0  0  0  0  0  0  0
    2.1460    0.9360    0.0000 N   0  0  0  0  0  0  0  0  0  0  0  0
    0.9350    0.0490    0.0000 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1750    0.9470    0.0000 N   0  0  0  0  0  0  0  0  0  0  0  0
    2.5730   -0.3560    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.9110    1.9700    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6300    1.5290    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3530   -0.2900    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    4.4520    1.2800    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.0000    3.3000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6780    1.1230    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3000   -1.1520    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    5.4000    1.0000    0.0180 H   0  0  0  0  0  0  0  0  0  0  0  0
    4.2000    2.3000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    4.5000    1.1000   -1.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.9000    3.5000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.5000    3.8000    0.8500 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.5000    3.8000   -0.8500 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3000    0.3000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9000    1.8000    0.8000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9000    1.8000   -0.8000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3000   -1.1520    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  7  1  2  0  0  0  0
  7  4  1  0  0  0  0
  9  4  1  0  0  0  0
  4  8  1  0  0  0  0
  3  7  1  0  0  0  0
  3 11  1  0  0  0  0
  5 10  1  0  0  0  0
  5  9  2  0  0  0  0
  6  9  1  0  0  0  0
  6 13  1  0  0  0  0
  6 10  1  0  0  0  0
  10  2  2  0  0  0  0
  8 12  1  0  0  0  0
 11 15  1  0  0  0  0
 11 16  1  0  0  0  0
 11 17  1  0  0  0  0
 12 18  1  0  0  0  0
 12 19  1  0  0  0  0
 12 20  1  0  0  0  0
 13 21  1  0  0  0  0
 13 22  1  0  0  0  0
 13 23  1  0  0  0  0
 14 24  1  0  0  0  0
  8  1  0  0  0  0  0
  3  4  1  0  0  0  0
M  END
$$$$`
    },

    "aspirin": {
        name: "Aspirin (Acid acetylsalicylic)",
        formula: "C9H8O4",
        englishName: "Aspirin",
        description: "Aspirin là thuốc giảm đau, hạ sốt và chống viêm phổ biến nhất thế giới.",
        molarMass: "180.157 g/mol",
        state: "Rắn",
        sdf: `
  Molecule
  ChemDraw

 21 21  0  0  0  0  0  0  0  0999 V2000
    1.2124   -0.7000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.4249    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.4249    1.4000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.2124    2.1000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    1.4000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.2124   -2.1000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -2.8000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.4249   -2.8000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2124    2.1000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2124    3.5000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4249    4.2000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2124    4.9500    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    3.6374   -0.7000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.6374    2.1000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2124    3.5000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2124    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -3.8000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.2374    3.5000    0.5000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4249    5.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.2374    3.5000   -0.5000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0  0  0  0
  2  3  1  0  0  0  0
  3  4  2  0  0  0  0
  4  5  1  0  0  0  0
  5  6  2  0  0  0  0
  6  1  1  0  0  0  0
  1  7  1  0  0  0  0
  7  8  2  0  0  0  0
  7  9  1  0  0  0  0
  5 10  1  0  0  0  0
 10 11  1  0  0  0  0
 11 12  1  0  0  0  0
 11 13  2  0  0  0  0
  2 14  1  0  0  0  0
  3 15  1  0  0  0  0
  4 16  1  0  0  0  0
  6 17  1  0  0  0  0
  8 18  1  0  0  0  0
 12 19  1  0  0  0  0
 12 20  1  0  0  0  0
 12 21  1  0  0  0  0
M  END
$$$$`
    },

    "acetic acid": {
        name: "Acid acetic (Giấm)",
        formula: "CH3COOH",
        englishName: "Acetic acid",
        description: "Acid acetic là acid hữu cơ yếu, có trong giấm ăn (~5%). Dùng làm dung môi và trong công nghiệp thực phẩm.",
        molarMass: "60.052 g/mol",
        state: "Lỏng",
        sdf: `
  Molecule
  ChemDraw

  8  7  0  0  0  0  0  0  0  0999 V2000
   -1.3380    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6200    1.0700    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.6800   -1.0700    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.7800    0.9300    0.5000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.7800   -0.9300    0.5000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.7800    0.0000   -1.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.6000   -1.0700    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  2  3  2  0  0  0  0
  2  4  1  0  0  0  0
  1  5  1  0  0  0  0
  1  6  1  0  0  0  0
  1  7  1  0  0  0  0
  4  8  1  0  0  0  0
M  END
$$$$`
    },

    "benzene": {
        name: "Benzen",
        formula: "C6H6",
        englishName: "Benzene",
        description: "Benzen là hiđrocacbon thơm cơ bản, dung môi công nghiệp quan trọng. Chú ý: độc hại, gây ung thư.",
        molarMass: "78.111 g/mol",
        state: "Lỏng",
        sdf: `
  Molecule
  ChemDraw

 12 12  0  0  0  0  0  0  0  0999 V2000
    1.2124    0.7000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.2124   -0.7000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -1.4000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2124   -0.7000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2124    0.7000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    1.4000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.1600    1.2500    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.1600   -1.2500    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -2.5000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1600   -1.2500    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1600    1.2500    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    2.5000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0  0  0  0
  2  3  1  0  0  0  0
  3  4  2  0  0  0  0
  4  5  1  0  0  0  0
  5  6  2  0  0  0  0
  6  1  1  0  0  0  0
  1  7  1  0  0  0  0
  2  8  1  0  0  0  0
  3  9  1  0  0  0  0
  4 10  1  0  0  0  0
  5 11  1  0  0  0  0
  6 12  1  0  0  0  0
M  END
$$$$`
    },

    "sodium bicarbonate": {
        name: "Baking soda (NaHCO3)",
        formula: "NaHCO3",
        englishName: "Sodium bicarbonate",
        description: "Sodium bicarbonate (baking soda) dùng trong nấu ăn, dược phẩm và xử lý môi trường.",
        molarMass: "84.007 g/mol",
        state: "Rắn",
        sdf: `
  Molecule
  ChemDraw

  6  5  0  0  0  0  0  0  0  0999 V2000
   -1.5000    0.0000    0.0000 Na  0  0  0  0  0  0  0  0  0  0  0  0
    0.2000    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.0000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.2000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    3.2000    0.8000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    3.2000   -0.8000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  2  3  1  0  0  0  0
  3  4  1  0  0  0  0
  4  5  2  0  0  0  0
  4  6  1  0  0  0  0
  1  3  1  0  0  0  0
M  END
$$$$`
    },

    "iron": {
        name: "Iron",
        formula: "Fe",
        englishName: "Iron",
        description: "Iron là kim loại chuyển tiếp phổ biến nhất, là thành phần chính của thép và là nguyên tố nhiều thứ 4 trong vỏ Trái Đất.",
        molarMass: "55.845 g/mol",
        state: "Rắn",
        sdf: `
  Molecule
  ChemDraw

  1  0  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Fe  0  0  0  0  0  0  0  0  0  0  0  0
M  END
$$$$`
    },

    "copper": {
        name: "Copper",
        formula: "Cu",
        englishName: "Copper",
        description: "Copper là kim loại màu đỏ cam, dẫn điện và dẫn nhiệt tốt. Dùng trong dây điện, đồng xu và hợp kim.",
        molarMass: "63.546 g/mol",
        state: "Rắn",
        sdf: `
  Molecule
  ChemDraw

  1  0  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Cu  0  0  0  0  0  0  0  0  0  0  0  0
M  END
$$$$`
    },

    "carbon": {
        name: "Carbon",
        formula: "C",
        englishName: "Carbon",
        description: "Carbon là nguyên tố nền tảng của sự sống, tồn tại dưới dạng kim cương, than chì và than đá.",
        molarMass: "12.011 g/mol",
        state: "Rắn",
        sdf: `
  Molecule
  ChemDraw

  1  0  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
M  END
$$$$`
    },

    "calcium carbonate": {
        name: "Đá vôi (CaCO3)",
        formula: "CaCO3",
        englishName: "Calcium carbonate",
        description: "CaCO₃ là thành phần chính của đá vôi, đá cẩm thạch và vỏ trai. Dùng trong xây dựng và sản xuất vôi.",
        molarMass: "100.09 g/mol",
        state: "Rắn",
        sdf: `
  Molecule
  ChemDraw

  5  4  0  0  0  0  0  0  0  0999 V2000
   -1.5000    0.0000    0.0000 Ca  0  0  0  0  0  0  0  0  0  0  0  0
    0.5000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.5000    0.8660    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.5000   -0.8660    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  2  3  2  0  0  0  0
  2  4  1  0  0  0  0
  2  5  1  0  0  0  0
  1  5  1  0  0  0  0
M  END
$$$$`
    },

    "nitric acid": {
        name: "Acid nitric",
        formula: "HNO3",
        englishName: "Nitric acid",
        description: "Acid nitric là acid vô cơ mạnh, chất lỏng không màu đến vàng nhạt, tính oxy hóa rất mạnh. Nó phản ứng với hầu hết kim loại và chất hữu cơ, tạo khói NO₂ màu nâu khi tiếp xúc không khí.",
        molarMass: "63.01 g/mol",
        state: "Lỏng",
        properties: [
            { label: "Công thức hóa học", value: "HNO₃" },
            { label: "Khối lượng mol", value: "63.01 g/mol" },
            { label: "Trạng thái (25°C)", value: "Lỏng" },
            { label: "Điểm sôi", value: "83°C" },
            { label: "Điểm nóng chảy", value: "-42°C" },
            { label: "Khối lượng riêng", value: "1.51 g/cm³" },
            { label: "Tính acid", value: "Acid mạnh" },
            { label: "Màu sắc", value: "Không màu đến vàng" },
            { label: "Độ tan trong nước", value: "Tan vô hạn" },
            { label: "Ứng dụng", value: "Phân đạm, thuốc nổ (TNT), sản xuất thuốc" },
            { label: "Cảnh báo", value: "Ăn mòn cao, oxy hóa mạnh" }
        ],
        sdf: `
  Molecule
  ChemDraw

  5  4  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 N   0  0  0  0  0  0  0  0  0  0  0  0
    1.1000    0.6364    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.1000   -0.6364    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2000    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0  0  0  0
  1  3  1  0  0  0  0
  1  4  1  0  0  0  0
  4  5  1  0  0  0  0
M  END
$$$$`
    },

    "phosphoric acid": {
        name: "Acid phosphoric",
        formula: "H3PO4",
        englishName: "Phosphoric acid",
        description: "H₃PO₄ là acid ba nấc yếu, dùng trong phân bón, đồ uống có ga và xử lý kim loại.",
        molarMass: "97.994 g/mol",
        state: "Lỏng",
        sdf: `
  Molecule
  ChemDraw

  8  7  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 P   0  0  0  0  0  0  0  0  0  0  0  0
    1.2000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    1.2000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -1.2000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.1000    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1000    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    2.1000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  1  3  1  0  0  0  0
  1  4  1  0  0  0  0
  1  5  2  0  0  0  0
  2  6  1  0  0  0  0
  3  7  1  0  0  0  0
  4  8  1  0  0  0  0
M  END
$$$$`
    },

    "potassium hydroxide": {
        name: "Potassium hydroxide",
        formula: "KOH",
        englishName: "Potassium hydroxide",
        description: "KOH là bazơ mạnh, tan tốt trong nước, dùng trong sản xuất xà phòng và pin kiềm.",
        molarMass: "56.105 g/mol",
        state: "Rắn",
        sdf: `
  Molecule
  ChemDraw

  3  2  0  0  0  0  0  0  0  0999 V2000
   -0.8000    0.0000    0.0000 K   0  0  0  0  0  0  0  0  0  0  0  0
    0.8000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.8000    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  2  3  1  0  0  0  0
M  END
$$$$`
    },

    "calcium hydroxide": {
        name: "Calcium hydroxide (Vôi tôi)",
        formula: "Ca(OH)2",
        englishName: "Calcium hydroxide",
        description: "Ca(OH)₂ là bazơ ít tan, dùng trong xây dựng (vôi tôi), xử lý nước và nông nghiệp.",
        molarMass: "74.093 g/mol",
        state: "Rắn",
        sdf: `
  Molecule
  ChemDraw

  5  4  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Ca  0  0  0  0  0  0  0  0  0  0  0  0
    1.4000    0.8000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.4000   -0.8000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.3000    0.8000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.3000   -0.8000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  1  3  1  0  0  0  0
  2  4  1  0  0  0  0
  3  5  1  0  0  0  0
M  END
$$$$`
    },

    "chlorine": {
        name: "Khí Chlorine",
        formula: "Cl2",
        englishName: "Chlorine",
        description: "Chlorine là khí màu vàng lục, độc, mùi hắc. Dùng để khử trùng nước và sản xuất PVC.",
        molarMass: "70.906 g/mol",
        state: "Khí",
        sdf: `
  Molecule
  ChemDraw

  2  1  0  0  0  0  0  0  0  0999 V2000
   -1.0000    0.0000    0.0000 Cl  0  0  0  0  0  0  0  0  0  0  0  0
    1.0000    0.0000    0.0000 Cl  0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
M  END
$$$$`
    },

    "zinc": {
        name: "Kẽm (Zn)",
        formula: "Zn",
        englishName: "Zinc",
        description: "Kẽm là kim loại màu xanh trắng bạc, có tính khử trung bình. Tác dụng với axit, bazơ mạnh và oxi. Dùng mạ kẽm, làm pin khô và hợp kim đồng thau.",
        molarMass: "65.38 g/mol",
        state: "Rắn",
        properties: [
            { label: "Ký hiệu hóa học", value: "Zn" },
            { label: "Số nguyên tử", value: "30" },
            { label: "Khối lượng mol", value: "65.38 g/mol" },
            { label: "Trạng thái (25°C)", value: "Rắn" },
            { label: "Điểm nóng chảy", value: "419.5°C" },
            { label: "Điểm sôi", value: "907°C" },
            { label: "Khối lượng riêng", value: "7.133 g/cm³" },
            { label: "Màu sắc", value: "Xanh trắng bạc" },
            { label: "Ứng dụng", value: "Mạ kẽm, pin khô, hợp kim đồng thau (Cu-Zn)" }
        ],
        sdf: `
  Molecule
  ChemDraw

  1  0  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Zn  0  0  0  0  0  0  0  0  0  0  0  0
M  END
$$$$`
    },

    "aluminum": {
        name: "Nhôm (Al)",
        formula: "Al",
        englishName: "Aluminum",
        description: "Nhôm là kim loại nhẹ, màu trắng bạc, dẫn điện và dẫn nhiệt tốt. Trên bề mặt có lớp Al₂O₃ bảo vệ. Dùng làm vật liệu xây dựng, đồ gia dụng và trong hàng không.",
        molarMass: "26.982 g/mol",
        state: "Rắn",
        properties: [
            { label: "Ký hiệu hóa học", value: "Al" },
            { label: "Số nguyên tử", value: "13" },
            { label: "Khối lượng mol", value: "26.982 g/mol" },
            { label: "Trạng thái (25°C)", value: "Rắn" },
            { label: "Điểm nóng chảy", value: "660.3°C" },
            { label: "Điểm sôi", value: "2519°C" },
            { label: "Khối lượng riêng", value: "2.70 g/cm³" },
            { label: "Màu sắc", value: "Trắng bạc" },
            { label: "Ứng dụng", value: "Xây dựng, hàng không, đồ gia dụng" }
        ],
        sdf: `
  Molecule
  ChemDraw

  1  0  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Al  0  0  0  0  0  0  0  0  0  0  0  0
M  END
$$$$`
    },

    "sodium": {
        name: "Natri (Na)",
        formula: "Na",
        englishName: "Sodium",
        description: "Natri là kim loại kiềm mềm, màu trắng bạc, rất hoạt động. Tác dụng mạnh với nước và oxi. Dùng trong sản xuất NaOH, Na₂CO₃ và hợp kim.",
        molarMass: "22.990 g/mol",
        state: "Rắn",
        properties: [
            { label: "Ký hiệu hóa học", value: "Na" },
            { label: "Số nguyên tử", value: "11" },
            { label: "Khối lượng mol", value: "22.990 g/mol" },
            { label: "Điểm nóng chảy", value: "97.8°C" },
            { label: "Điểm sôi", value: "883°C" },
            { label: "Khối lượng riêng", value: "0.97 g/cm³" },
            { label: "Màu sắc", value: "Trắng bạc" },
            { label: "Tính chất đặc biệt", value: "Phản ứng mạnh với nước, tạo NaOH + H₂" }
        ],
        sdf: `
  Molecule
  ChemDraw

  1  0  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Na  0  0  0  0  0  0  0  0  0  0  0  0
M  END
$$$$`
    },

    "potassium": {
        name: "Kali (K)",
        formula: "K",
        englishName: "Potassium",
        description: "Kali là kim loại kiềm mềm hơn natri, hoạt động hóa học rất mạnh. Tác dụng mạnh với nước và oxi. Cần thiết cho cơ thể người.",
        molarMass: "39.098 g/mol",
        state: "Rắn",
        properties: [
            { label: "Ký hiệu hóa học", value: "K" },
            { label: "Số nguyên tử", value: "19" },
            { label: "Khối lượng mol", value: "39.098 g/mol" },
            { label: "Điểm nóng chảy", value: "63.5°C" },
            { label: "Điểm sôi", value: "759°C" },
            { label: "Khối lượng riêng", value: "0.89 g/cm³" },
            { label: "Tính chất đặc biệt", value: "Phản ứng rất mạnh với nước, bốc cháy ngọn lửa tím" }
        ],
        sdf: `
  Molecule
  ChemDraw

  1  0  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 K   0  0  0  0  0  0  0  0  0  0  0  0
M  END
$$$$`
    },

    "magnesium": {
        name: "Magie (Mg)",
        formula: "Mg",
        englishName: "Magnesium",
        description: "Magie là kim loại nhẹ, màu trắng bạc. Cháy trong không khí với ngọn lửa sáng trắng chói. Dùng trong hợp kim nhẹ, pháo hoa và thực phẩm bổ sung.",
        molarMass: "24.305 g/mol",
        state: "Rắn",
        properties: [
            { label: "Ký hiệu hóa học", value: "Mg" },
            { label: "Số nguyên tử", value: "12" },
            { label: "Khối lượng mol", value: "24.305 g/mol" },
            { label: "Điểm nóng chảy", value: "650°C" },
            { label: "Điểm sôi", value: "1090°C" },
            { label: "Khối lượng riêng", value: "1.74 g/cm³" },
            { label: "Tính chất đặc biệt", value: "Cháy sáng trắng chói trong O₂" }
        ],
        sdf: `
  Molecule
  ChemDraw

  1  0  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Mg  0  0  0  0  0  0  0  0  0  0  0  0
M  END
$$$$`
    },

    "calcium": {
        name: "Canxi (Ca)",
        formula: "Ca",
        englishName: "Calcium",
        description: "Canxi là kim loại kiềm thổ, quan trọng cho xương và răng. Tác dụng với nước tạo Ca(OH)₂ và H₂. Có nhiều trong đá vôi (CaCO₃).",
        molarMass: "40.078 g/mol",
        state: "Rắn",
        properties: [
            { label: "Ký hiệu hóa học", value: "Ca" },
            { label: "Số nguyên tử", value: "20" },
            { label: "Khối lượng mol", value: "40.078 g/mol" },
            { label: "Điểm nóng chảy", value: "842°C" },
            { label: "Điểm sôi", value: "1484°C" },
            { label: "Khối lượng riêng", value: "1.55 g/cm³" },
            { label: "Ứng dụng", value: "Dinh dưỡng xương, xây dựng, luyện kim" }
        ],
        sdf: `
  Molecule
  ChemDraw

  1  0  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Ca  0  0  0  0  0  0  0  0  0  0  0  0
M  END
$$$$`
    },

    "silver": {
        name: "Bạc (Ag)",
        formula: "Ag",
        englishName: "Silver",
        description: "Bạc là kim loại quý, màu trắng sáng, dẫn điện tốt nhất trong tất cả kim loại. Dùng trong trang sức, điện tử và kháng khuẩn.",
        molarMass: "107.87 g/mol",
        state: "Rắn",
        properties: [
            { label: "Ký hiệu hóa học", value: "Ag" },
            { label: "Số nguyên tử", value: "47" },
            { label: "Khối lượng mol", value: "107.87 g/mol" },
            { label: "Điểm nóng chảy", value: "961.8°C" },
            { label: "Độ dẫn điện", value: "Cao nhất trong các kim loại" },
            { label: "Màu sắc", value: "Trắng sáng" },
            { label: "Ứng dụng", value: "Trang sức, điện tử, kháng khuẩn" }
        ],
        sdf: `
  Molecule
  ChemDraw

  1  0  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Ag  0  0  0  0  0  0  0  0  0  0  0  0
M  END
$$$$`
    },

    "gold": {
        name: "Vàng (Au)",
        formula: "Au",
        englishName: "Gold",
        description: "Vàng là kim loại quý, màu vàng đặc trưng, rất bền, không bị oxi hóa trong không khí. Dùng làm trang sức, dự trữ ngoại tệ và trong điện tử.",
        molarMass: "196.97 g/mol",
        state: "Rắn",
        properties: [
            { label: "Ký hiệu hóa học", value: "Au" },
            { label: "Số nguyên tử", value: "79" },
            { label: "Khối lượng mol", value: "196.97 g/mol" },
            { label: "Điểm nóng chảy", value: "1064°C" },
            { label: "Màu sắc", value: "Vàng đặc trưng" },
            { label: "Tính chất đặc biệt", value: "Không bị oxi hóa, rất dẻo và mềm" },
            { label: "Ứng dụng", value: "Trang sức, tiền tệ, điện tử" }
        ],
        sdf: `
  Molecule
  ChemDraw

  1  0  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Au  0  0  0  0  0  0  0  0  0  0  0  0
M  END
$$$$`
    },

    "zinc oxide": {
        name: "Kẽm oxit (ZnO)",
        formula: "ZnO",
        englishName: "Zinc oxide",
        description: "ZnO là oxit lưỡng tính, màu trắng. Tác dụng với cả axit và bazơ. Dùng làm sơn, mỹ phẩm và trong y tế (kem chống nắng).",
        molarMass: "81.38 g/mol",
        state: "Rắn",
        properties: [
            { label: "Công thức hóa học", value: "ZnO" },
            { label: "Tính chất", value: "Oxit lưỡng tính" },
            { label: "Màu sắc", value: "Trắng" },
            { label: "Ứng dụng", value: "Sơn, mỹ phẩm, kem chống nắng" }
        ],
        sdf: `
  Molecule
  ChemDraw

  2  1  0  0  0  0  0  0  0  0999 V2000
   -0.8000    0.0000    0.0000 Zn  0  0  0  0  0  0  0  0  0  0  0  0
    0.8000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
M  END
$$$$`
    },

    "aluminum oxide": {
        name: "Nhôm oxit (Al₂O₃)",
        formula: "Al2O3",
        englishName: "Aluminum oxide",
        description: "Al₂O₃ là oxit lưỡng tính, rất cứng và bền. Tồn tại trong tự nhiên dưới dạng corundum (đá hồng ngọc, đá saphia). Dùng làm vật liệu mài, ceramic.",
        molarMass: "101.96 g/mol",
        state: "Rắn",
        properties: [
            { label: "Công thức hóa học", value: "Al₂O₃" },
            { label: "Tính chất", value: "Oxit lưỡng tính" },
            { label: "Điểm nóng chảy", value: "2072°C" },
            { label: "Ứng dụng", value: "Vật liệu mài, gốm sứ cao cấp, luyện nhôm" }
        ],
        sdf: `
  Molecule
  ChemDraw

  5  4  0  0  0  0  0  0  0  0999 V2000
   -1.5000    0.0000    0.0000 Al  0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.9000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -0.9000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.5000    0.0000    0.0000 Al  0  0  0  0  0  0  0  0  0  0  0  0
    3.0000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  1  3  1  0  0  0  0
  4  2  1  0  0  0  0
  4  5  2  0  0  0  0
M  END
$$$$`
    },

    "iron oxide": {
        name: "Sắt(III) oxit (Fe₂O₃)",
        formula: "Fe2O3",
        englishName: "Iron(III) oxide",
        description: "Fe₂O₃ là oxit sắt màu đỏ nâu, thành phần chính của gỉ sắt. Dùng làm chất màu (son đỏ), trong luyện kim và sản xuất nam châm.",
        molarMass: "159.69 g/mol",
        state: "Rắn",
        properties: [
            { label: "Công thức hóa học", value: "Fe₂O₃" },
            { label: "Màu sắc", value: "Đỏ nâu" },
            { label: "Tính chất", value: "Oxit bazơ" },
            { label: "Điểm nóng chảy", value: "1565°C" },
            { label: "Ứng dụng", value: "Chất màu, luyện gang thép, nam châm" }
        ],
        sdf: `
  Molecule
  ChemDraw

  5  4  0  0  0  0  0  0  0  0999 V2000
   -1.5000    0.0000    0.0000 Fe  0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.9000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -0.9000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.5000    0.0000    0.0000 Fe  0  0  0  0  0  0  0  0  0  0  0  0
    3.0000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  1  3  1  0  0  0  0
  4  2  1  0  0  0  0
  4  5  2  0  0  0  0
M  END
$$$$`
    },

    "hydrogen sulfide": {
        name: "Khí Hidro sunfua (H₂S)",
        formula: "H2S",
        englishName: "Hydrogen sulfide",
        description: "H₂S là khí không màu, mùi trứng thối, rất độc. Tan trong nước tạo axit sunfuhidric yếu. Có trong khí núi lửa và khí tự nhiên.",
        molarMass: "34.08 g/mol",
        state: "Khí",
        properties: [
            { label: "Công thức hóa học", value: "H₂S" },
            { label: "Mùi", value: "Trứng thối đặc trưng" },
            { label: "Độc tính", value: "Rất độc" },
            { label: "Tính axit", value: "Axit yếu trong nước" }
        ],
        sdf: `
  Molecule
  ChemDraw

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.4000 S   0  0  0  0  0  0  0  0  0  0  0  0
    0.9600    0.0000   -0.1400 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9600    0.0000   -0.1400 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  1  3  1  0  0  0  0
M  END
$$$$`
    },

    "sulfur dioxide": {
        name: "Lưu huỳnh đioxit (SO₂)",
        formula: "SO2",
        englishName: "Sulfur dioxide",
        description: "SO₂ là khí không màu, mùi hắc, gây ô nhiễm không khí và mưa axit. Sinh ra khi đốt than, lưu huỳnh. Dùng làm chất bảo quản thực phẩm.",
        molarMass: "64.06 g/mol",
        state: "Khí",
        properties: [
            { label: "Công thức hóa học", value: "SO₂" },
            { label: "Mùi", value: "Hắc, cay" },
            { label: "Tác hại", value: "Gây mưa axit, ô nhiễm không khí" },
            { label: "Ứng dụng", value: "Bảo quản thực phẩm, sản xuất H₂SO₄" }
        ],
        sdf: `
  Molecule
  ChemDraw

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 S   0  0  0  0  0  0  0  0  0  0  0  0
    1.3000    0.5000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3000    0.5000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0  0  0  0
  1  3  2  0  0  0  0
M  END
$$$$`
    },

    "copper sulfate": {
        name: "Đồng(II) sunfat (CuSO₄)",
        formula: "CuSO4",
        englishName: "Copper sulfate",
        description: "CuSO₄ khan là chất bột trắng. Dạng ngậm nước CuSO₄·5H₂O có màu xanh lam đặc trưng. Dùng trong nông nghiệp (diệt nấm), mạ điện và phòng thí nghiệm.",
        molarMass: "159.61 g/mol",
        state: "Rắn",
        properties: [
            { label: "Công thức hóa học", value: "CuSO₄" },
            { label: "Màu sắc", value: "Xanh lam (dạng ngậm nước), trắng (dạng khan)" },
            { label: "Ứng dụng", value: "Nông nghiệp, mạ điện, thí nghiệm hóa học" }
        ],
        sdf: `
  Molecule
  ChemDraw

  6  5  0  0  0  0  0  0  0  0999 V2000
   -1.5000    0.0000    0.0000 Cu  0  0  0  0  0  0  0  0  0  0  0  0
    0.5000    0.0000    0.0000 S   0  0  0  0  0  0  0  0  0  0  0  0
    0.5000    1.4000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.5000   -1.4000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.9000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  2  3  2  0  0  0  0
  2  4  2  0  0  0  0
  2  5  1  0  0  0  0
  2  6  1  0  0  0  0
  1  6  1  0  0  0  0
M  END
$$$$`
    }
};


// Build search index with aliases
const MOLECULE_ALIASES = {
    // Vietnamese names
    "nước": "water",
    "khí co2": "carbon dioxide",
    "co2": "carbon dioxide",
    "cacbon dioxide": "carbon dioxide",
    "amoniac": "ammonia",
    "nh3": "ammonia",
    "metan": "methane",
    "khí metan": "methane",
    "ch4": "methane",
    "etanol": "ethanol",
    "alcohol": "ethanol",
    "alcohol etylic": "ethanol",
    "cồn": "ethanol",
    "glucozơ": "glucose",
    "glucose": "glucose",
    "đường": "glucose",
    "muối": "sodium chloride",
    "muối ăn": "sodium chloride",
    "nacl": "sodium chloride",
    "acid hydrochloric": "hydrochloric acid",
    "hcl": "hydrochloric acid",
    "acid sulfuric": "sulfuric acid",
    "h2so4": "sulfuric acid",
    "oxy": "oxygen",
    "khí oxy": "oxygen",
    "o2": "oxygen",
    "nitơ": "nitrogen",
    "n2": "nitrogen",
    "hidro": "hydrogen",
    "khí hidro": "hydrogen",
    "h2": "hydrogen",
    "xút": "sodium hydroxide",
    "naoh": "sodium hydroxide",
    "caffein": "caffeine",
    "aspirin": "aspirin",
    "giấm": "acetic acid",
    "acid acetic": "acetic acid",
    "ch3cooh": "acetic acid",
    "benzen": "benzene",
    "c6h6": "benzene",
    "baking soda": "sodium bicarbonate",
    "nahco3": "sodium bicarbonate",
    "sắt": "iron",
    "fe": "iron",
    "đồng": "copper",
    "cu": "copper",
    "cacbon": "carbon",
    "than": "carbon",
    "đá vôi": "calcium carbonate",
    "caco3": "calcium carbonate",
    // Newly added molecules
    "acid nitric": "nitric acid",
    "hno3": "nitric acid",
    "nitric acid": "nitric acid",
    "acid phosphoric": "phosphoric acid",
    "acid phosphoric": "phosphoric acid",
    "h3po4": "phosphoric acid",
    "phosphoric acid": "phosphoric acid",
    "kali hydroxide": "potassium hydroxide",
    "koh": "potassium hydroxide",
    "potassium hydroxide": "potassium hydroxide",
    "vôi tôi": "calcium hydroxide",
    "canxi hydroxide": "calcium hydroxide",
    "ca(oh)2": "calcium hydroxide",
    "calcium hydroxide": "calcium hydroxide",
    "clo": "chlorine",
    "khí clo": "chlorine",
    "cl2": "chlorine",
    "chlorine": "chlorine",
    // English aliases
    "water": "water",
    "carbon dioxide": "carbon dioxide",
    "ammonia": "ammonia",
    "methane": "methane",
    "ethanol": "ethanol",
    "glucose": "glucose",
    "salt": "sodium chloride",
    "sodium chloride": "sodium chloride",
    "hcl": "hydrochloric acid",
    "hydrochloric acid": "hydrochloric acid",
    "sulfuric acid": "sulfuric acid",
    "oxygen": "oxygen",
    "nitrogen": "nitrogen",
    "hydrogen": "hydrogen",
    "sodium hydroxide": "sodium hydroxide",
    "caffeine": "caffeine",
    "aspirin": "aspirin",
    "acetic acid": "acetic acid",
    "vinegar": "acetic acid",
    "benzene": "benzene",
    "baking soda": "sodium bicarbonate",
    "iron": "iron",
    "copper": "copper",
    "carbon": "carbon",
    "limestone": "calcium carbonate",
    "calcium carbonate": "calcium carbonate",
    // New elements
    "kẽm": "zinc",
    "zn": "zinc",
    "zinc": "zinc",
    "nhôm": "aluminum",
    "al": "aluminum",
    "aluminum": "aluminum",
    "aluminium": "aluminum",
    "natri": "sodium",
    "na": "sodium",
    "sodium": "sodium",
    "kali": "potassium",
    "k": "potassium",
    "potassium": "potassium",
    "magie": "magnesium",
    "mg": "magnesium",
    "magnesium": "magnesium",
    "canxi": "calcium",
    "ca": "calcium",
    "calcium": "calcium",
    "bạc": "silver",
    "ag": "silver",
    "silver": "silver",
    "vàng": "gold",
    "au": "gold",
    "gold": "gold",
    // Oxides
    "kẽm oxit": "zinc oxide",
    "zno": "zinc oxide",
    "zinc oxide": "zinc oxide",
    "nhôm oxit": "aluminum oxide",
    "al2o3": "aluminum oxide",
    "aluminum oxide": "aluminum oxide",
    "alumina": "aluminum oxide",
    "gỉ sắt": "iron oxide",
    "sắt oxit": "iron oxide",
    "fe2o3": "iron oxide",
    "iron oxide": "iron oxide",
    // Gases & compounds
    "hidro sunfua": "hydrogen sulfide",
    "h2s": "hydrogen sulfide",
    "hydrogen sulfide": "hydrogen sulfide",
    "lưu huỳnh đioxit": "sulfur dioxide",
    "so2": "sulfur dioxide",
    "sulfur dioxide": "sulfur dioxide",
    "đồng sunfat": "copper sulfate",
    "cuso4": "copper sulfate",
    "copper sulfate": "copper sulfate",
    "phèn xanh": "copper sulfate"
};

/**
 * Look up a molecule from the built-in database
 * @param {string} query - The search query
 * @returns {{found: boolean, data?: object}} 
 */
const lookupBuiltinMolecule = (query) => {
    if (!query) return { found: false };

    const normalized = query.toLowerCase().trim();

    const buildResult = (mol) => {
        const props = mol.properties || [
            { label: "Công thức hóa học", value: mol.formula },
            { label: "Khối lượng mol", value: mol.molarMass },
            { label: "Trạng thái (điều kiện thường)", value: mol.state }
        ];
        return {
            found: true,
            data: {
                valid: true,
                englishName: mol.englishName,
                name: mol.name,
                formula: mol.formula,
                description: mol.description,
                moleculeStructure: mol.sdf.trim(),
                properties: props,
                isBuiltin: true
            }
        };
    };

    // Direct alias lookup
    const key = MOLECULE_ALIASES[normalized];
    if (key && MOLECULE_DB[key]) {
        return buildResult(MOLECULE_DB[key]);
    }

    // Partial match: check if any alias matches a substring
    for (const [alias, dbKey] of Object.entries(MOLECULE_ALIASES)) {
        if (alias.includes(normalized) || normalized.includes(alias)) {
            const mol = MOLECULE_DB[dbKey];
            if (mol) return buildResult(mol);
        }
    }

    return { found: false };
};

/**
 * Detects if a user message is asking for info about a specific substance
 * @param {string} text - User message
 * @returns {object|null} - Molecule data or null
 */
const detectSubstanceInText = (text) => {
    if (!text) return null;
    const normalized = text.toLowerCase().trim();
    
    // Check if it's an inquiry (What is, information about, etc.)
    const inquiryKeywords = ["là gì", "thông tin", "tìm hiểu", "giải thích", "cấu tạo", "what is", "info"];
    const isInquiry = inquiryKeywords.some(kw => normalized.includes(kw));
    
    // We want to match aliases that appear in the text
    // Sort aliases by length descending to match longer multi-word names first
    const sortedAliases = Object.keys(MOLECULE_ALIASES).sort((a, b) => b.length - a.length);

    for (const alias of sortedAliases) {
        // Use word boundaries to avoid partial matches (e.g., matching "carbon" inside "hydrocarbon")
        const escapedAlias = alias.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
        const pattern = isInquiry
            ? `\\b${escapedAlias}\\b` // Match as a whole word
            : `^${escapedAlias}$`;   // Match exact string
            
        const regex = new RegExp(pattern, 'i');
        if (regex.test(normalized)) {
            const dbKey = MOLECULE_ALIASES[alias];
            return MOLECULE_DB[dbKey];
        }
    }
    
    return null;
};

module.exports = { lookupBuiltinMolecule, detectSubstanceInText, MOLECULE_DB };
