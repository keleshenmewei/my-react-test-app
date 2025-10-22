import { useEffect, useMemo, useState } from 'react';
import { Layout, Radio } from 'antd';
import { AccountBookTwoTone, Html5TwoTone } from '@ant-design/icons';
import DualChart from './component/charts';

const { Header, Content } = Layout;
const App = () => {
  const [energy, setEnergy] = useState<string>('energy')
  const [address, setAddress] = useState<string>('address')
  const [needData, setNeedData] = useState<any>([])
  const mockData = useMemo(() => {
    const energyTypes = [
      { type: 'energy1', address: 'address1', range: [0, 5] },
      { type: 'energy2', address: 'address2', range: [5, 10] },
      { type: 'energy3', address: 'address3', range: [10, 15] },
      { type: 'energy4', address: 'address4', range: [15, 20] },
      { type: 'energy5', address: 'address5', range: [20, 25] },
      { type: 'energy6', address: 'address6', range: [25, 30] },
    ];

    return Array.from({ length: 30 }).map((_, index) => {
      const energyType: any = energyTypes.find(et =>
        index >= et.range[0] && index < et.range[1]
      );

      return {
        energyType: energyType.type,
        addressNum: energyType.address,
        name: `name${index}`,
        dayNum: Math.floor(Math.random() * 90) + 10,
        num1: Math.floor(Math.random() * 900000) / 10 + 10000,
        num2: (Math.round((Math.random() * 2 - 1) * 100) / 100) + '%',
        num3: Math.floor(Math.random() * 8099) / 100 + 10,
        num4: (Math.round((Math.random() * 2 - 1) * 100) / 100) + '%',
        data1: Array.from({ length: 10 }).map((tem, ind) => {
          return {
            str1: index * 10 + ind,
            str2: Math.floor(Math.random() * 90) + 10,
            str3: Math.floor(Math.random() * 90) + 10,
            str4: Math.floor(Math.random() * 90) + 10,
            str5: Math.floor(Math.random() * 90) + 10,
          }
        }),
        data2: Array.from({ length: 10 }).map((tem, ind) => {
          return {
            str1: index * 10 + ind,
            str2: Math.floor(Math.random() * 90) + 10,
            str3: Math.floor(Math.random() * 90) + 10,
            str4: Math.floor(Math.random() * 90) + 10,
            str5: Math.floor(Math.random() * 90) + 10,
          }
        })
      };
    });
  }, []);
  useEffect(() => {
    if (energy == 'energy' && address !== 'address') {
      setNeedData(mockData.filter((item: any) => { return item.addressNum == address }))
    } else if (energy !== 'energy' && address == 'address') {
      setNeedData(mockData.filter((item: any) => { return item.energyType == energy }))
    } else {
      setNeedData(mockData)
    }
  }, [energy, address])
  const [layoutInfo, setLayoutInfo] = useState({
    columns: 0,
    placeholderCount: 0
  });
    useEffect(() => {
    const calculateLayout = () => {
      const screenWidth = window.innerWidth;
      const containerWidth = screenWidth ; // 减去容器 padding
      
      // 计算每行列数
      const columns = Math.floor(containerWidth / (450));
      const actualColumns = Math.max(1, columns);
      
      // 计算项目宽度
      
      // 计算空白占位元素数量
      const remainingItems = needData.length % actualColumns;
      const placeholderCount = remainingItems === 0 ? 0 : actualColumns - remainingItems;

      setLayoutInfo({
        columns: actualColumns,
        placeholderCount
      });
    };

    // 初始计算
    calculateLayout();

    // 监听窗口大小变化
    window.addEventListener('resize', calculateLayout);
    
    return () => {
      window.removeEventListener('resize', calculateLayout);
    };
  }, [needData.length]);
  return (
    <Layout style={{ minHeight: '100vh', background: '#021529' }}>
      {/* 固定顶部导航栏 */}
      <Header
        style={{
          position: 'fixed',
          top: 0,
          zIndex: 1000,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Radio.Group value={energy}
          style={{ marginRight: 20 }}
          onChange={(e) => {
            setAddress('address')
            setEnergy(e.target.value)
          }}>
          <Radio.Button value="energy"><AccountBookTwoTone />全部</Radio.Button>
          <Radio.Button value="energy1"><AccountBookTwoTone />黑色</Radio.Button>
          <Radio.Button value="energy2"><AccountBookTwoTone />股指</Radio.Button>
          <Radio.Button value="energy3"><AccountBookTwoTone />金属</Radio.Button>
          <Radio.Button value="energy4"><AccountBookTwoTone />能化</Radio.Button>
          <Radio.Button value="energy5"><AccountBookTwoTone />农副</Radio.Button>
          <Radio.Button value="energy6"><AccountBookTwoTone />油脂</Radio.Button>
        </Radio.Group>
        <Radio.Group value={address} onChange={(e) => {
          setEnergy('energy')
          setAddress(e.target.value)
        }}>
          <Radio.Button value="address"><Html5TwoTone />全部</Radio.Button>
          <Radio.Button value="address1"><Html5TwoTone />广期所</Radio.Button>
          <Radio.Button value="address2"><Html5TwoTone />中金所</Radio.Button>
          <Radio.Button value="address3"><Html5TwoTone />上交所</Radio.Button>
          <Radio.Button value="address4"><Html5TwoTone />深交所</Radio.Button>
          <Radio.Button value="address6"><Html5TwoTone />上期所</Radio.Button>
          <Radio.Button value="address5"><Html5TwoTone />大商所</Radio.Button>
          <Radio.Button value="address7"><Html5TwoTone />郑商所</Radio.Button>
          <Radio.Button value="address8"><Html5TwoTone />能源中心</Radio.Button>
        </Radio.Group>
      </Header>

      {/* 内容区域 */}
      <Content >
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', marginTop: 70 }}>
          {needData.map((data: any) => {
            return <div style={{ marginBottom: 20 }} key={`DualChart${data.name}`} >
              <DualChart chartData={data} />
            </div>
          })}
          {Array.from({ length: layoutInfo.placeholderCount }).map((_, index) => (
            <div
              key={`placeholder-${index}`}
              className="grid-placeholder"
              style={{
                width: 450,
              }}
            />
          ))}
        </div>

      </Content>
    </Layout>
  );
};

export default App;