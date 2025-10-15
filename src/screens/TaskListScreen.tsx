import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';

// 定义数据类型
interface TaskItem {
  id: string;
  title: string;
  description: string;
  status: 'all' | 'inProgress' | 'completed';
  priority: 'high' | 'medium' | 'low';
}

// 模拟数据
const mockData: TaskItem[] = [
  {
    id: '1',
    title: '完成项目文档',
    description: '编写项目的技术文档和用户手册',
    status: 'inProgress',
    priority: 'high',
  },
  {
    id: '2',
    title: '代码审查',
    description: '审查团队成员的代码提交',
    status: 'completed',
    priority: 'medium',
  },
  {
    id: '3',
    title: '数据库优化',
    description: '优化数据库查询性能',
    status: 'inProgress',
    priority: 'high',
  },
  {
    id: '4',
    title: 'UI设计更新',
    description: '更新应用的用户界面设计',
    status: 'completed',
    priority: 'low',
  },
  {
    id: '5',
    title: '测试用例编写',
    description: '为新增功能编写测试用例',
    status: 'inProgress',
    priority: 'medium',
  },
  {
    id: '6',
    title: '性能测试',
    description: '进行应用的性能压力测试',
    status: 'completed',
    priority: 'high',
  },
  {
    id: '7',
    title: '用户反馈收集',
    description: '收集和分析用户反馈',
    status: 'inProgress',
    priority: 'low',
  },
  {
    id: '8',
    title: '安全审计',
    description: '进行应用的安全审计',
    status: 'completed',
    priority: 'high',
  },
];

// TabBar组件
const TabBar: React.FC<{
  activeTab: string;
  onTabPress: (tab: string) => void;
}> = ({ activeTab, onTabPress }) => {
  const tabs = [
    { key: 'all', label: '全部' },
    { key: 'inProgress', label: '进行中' },
    { key: 'completed', label: '已完成' },
  ];

  return (
    <View style={styles.tabBar}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.key}
          style={[
            styles.tabButton,
            activeTab === tab.key && styles.activeTabButton,
          ]}
          onPress={() => onTabPress(tab.key)}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === tab.key && styles.activeTabText,
            ]}
          >
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

// 列表项组件
const TaskItem: React.FC<{ item: TaskItem }> = ({ item }) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return '#FF6B6B';
      case 'medium':
        return '#FFD93D';
      case 'low':
        return '#6BCF7F';
      default:
        return '#6BCF7F';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'inProgress':
        return '进行中';
      case 'completed':
        return '已完成';
      default:
        return '未知';
    }
  };

  return (
    <View style={styles.taskItem}>
      <View style={styles.taskHeader}>
        <Text style={styles.taskTitle}>{item.title}</Text>
        <View
          style={[
            styles.priorityBadge,
            { backgroundColor: getPriorityColor(item.priority) },
          ]}
        >
          <Text style={styles.priorityText}>
            {item.priority === 'high' ? '高' : item.priority === 'medium' ? '中' : '低'}
          </Text>
        </View>
      </View>
      <Text style={styles.taskDescription}>{item.description}</Text>
      <View style={styles.taskFooter}>
        <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
      </View>
    </View>
  );
};

// 主组件
const TaskListScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const scrollViewRef = useRef<ScrollView>(null);
  const { width: screenWidth } = Dimensions.get('window');

  // 根据选中的tab过滤数据
  const getFilteredData = () => {
    if (activeTab === 'all') {
      return mockData;
    }
    return mockData.filter((item) => item.status === activeTab);
  };

  // Tab切换处理
  const handleTabPress = (tab: string) => {
    setActiveTab(tab);
    const tabIndex = ['all', 'inProgress', 'completed'].indexOf(tab);
    scrollViewRef.current?.scrollTo({
      x: tabIndex * screenWidth,
      animated: true,
    });
  };

  // 滑动结束处理
  const handleScrollEnd = (event: any) => {
    const scrollX = event.nativeEvent.contentOffset.x;
    const tabIndex = Math.round(scrollX / screenWidth);
    const tabs = ['all', 'inProgress', 'completed'];
    if (tabs[tabIndex]) {
      setActiveTab(tabs[tabIndex]);
    }
  };

  const renderTaskItem = ({ item }: { item: TaskItem }) => (
    <TaskItem item={item} />
  );

  // 渲染单个标签页内容
  const renderTabContent = (tabKey: string) => {
    const data = tabKey === 'all' ? mockData : mockData.filter((item) => item.status === tabKey);
    
    return (
      <View style={[styles.tabContent, { width: screenWidth }]}>
        <FlatList
          data={data}
          renderItem={renderTaskItem}
          keyExtractor={(item) => item.id}
          style={styles.list}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>任务列表</Text>
      </View>
      
      <TabBar activeTab={activeTab} onTabPress={handleTabPress} />
      
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        style={styles.scrollView}
      >
        {renderTabContent('all')}
        {renderTabContent('inProgress')}
        {renderTabContent('completed')}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
    textAlign: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTabButton: {
    borderBottomColor: '#007AFF',
  },
  tabText: {
    fontSize: 16,
    color: '#6C757D',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  tabContent: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  taskItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212529',
    flex: 1,
    marginRight: 12,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  taskDescription: {
    fontSize: 14,
    color: '#6C757D',
    lineHeight: 20,
    marginBottom: 12,
  },
  taskFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  statusText: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '500',
  },
});

export default TaskListScreen;
